const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');
require('dotenv').config();

const ProductManagerAgent = require('./core/agent');

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize agent
const agent = new ProductManagerAgent(process.env.OPENAI_API_KEY);

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api', limiter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Chat endpoint
app.post('/api/chat', [
  body('message').notEmpty().trim().escape(),
  body('userId').notEmpty().trim(),
  body('projectId').optional().trim(),
  body('conversationHistory').optional().isArray()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { message, userId, projectId = 'default', conversationHistory = [] } = req.body;

    const response = await agent.processUserInput(
      userId,
      projectId,
      message,
      conversationHistory
    );

    res.json({
      success: true,
      data: response
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process chat message'
    });
  }
});

// Generate PRD endpoint
app.post('/api/generate-prd', [
  body('projectData').notEmpty(),
  body('requirements').isArray()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { projectData, requirements } = req.body;

    const prd = await agent.generatePRD(projectData, requirements);

    res.json({
      success: true,
      data: {
        prd,
        generatedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('PRD generation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate PRD'
    });
  }
});

// Generate user stories endpoint
app.post('/api/generate-user-stories', [
  body('requirements').isArray().notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { requirements } = req.body;

    const userStories = await agent.generateUserStories(requirements);

    res.json({
      success: true,
      data: {
        userStories,
        generatedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('User stories generation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate user stories'
    });
  }
});

// Projects endpoints (mock data for now)
app.get('/api/projects', (req, res) => {
  const mockProjects = [
    {
      id: '1',
      name: 'Mobile App Redesign',
      description: 'Complete redesign of the mobile application',
      status: 'in-progress',
      createdAt: new Date('2024-01-15').toISOString(),
      updatedAt: new Date('2024-01-20').toISOString()
    },
    {
      id: '2',
      name: 'Payment System Integration',
      description: 'Integration of new payment gateway',
      status: 'planning',
      createdAt: new Date('2024-01-10').toISOString(),
      updatedAt: new Date('2024-01-18').toISOString()
    }
  ];

  res.json({ success: true, data: mockProjects });
});

app.post('/api/projects', [
  body('name').notEmpty().trim(),
  body('description').optional().trim()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, description } = req.body;
  const newProject = {
    id: Date.now().toString(),
    name,
    description: description || '',
    status: 'planning',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  res.status(201).json({ success: true, data: newProject });
});

// Documents endpoint (mock data)
app.get('/api/documents', (req, res) => {
  const mockDocuments = [
    {
      id: '1',
      title: 'Mobile App Redesign - PRD',
      type: 'prd',
      projectName: 'Mobile App Redesign',
      createdAt: new Date('2024-01-20').toISOString(),
      version: 2
    },
    {
      id: '2',
      title: 'Payment System - User Stories',
      type: 'user_stories',
      projectName: 'Payment System Integration',
      createdAt: new Date('2024-01-18').toISOString(),
      version: 1
    }
  ];

  res.json({ success: true, data: mockDocuments });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});