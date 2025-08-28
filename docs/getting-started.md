# Getting Started with PRD AI

## Prerequisites

- Node.js 18+ and npm 8+
- PostgreSQL 12+ (for production)
- OpenAI API key

## Quick Start

### 1. Environment Setup

```bash
# Clone the repository
git clone <repository-url>
cd prd_ai

# Copy environment variables
cp .env.example .env

# Edit .env with your configuration
nano .env
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend and frontend dependencies
npm run setup
```

### 3. Database Setup (Optional for development)

```bash
# For development, you can use SQLite or skip this step
cd backend
npx prisma migrate dev
npx prisma generate
```

### 4. Start Development Servers

```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run backend:dev  # Backend on port 3001
npm run frontend:dev # Frontend on port 3000
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## Configuration

### Required Environment Variables

```env
# OpenAI API (Required for agent functionality)
OPENAI_API_KEY="your-openai-api-key"

# JWT Secret (Required for auth)
JWT_SECRET="your-super-secret-jwt-key"

# Database (Optional for development)
DATABASE_URL="postgresql://user:pass@localhost:5432/prd_ai"
```

### Optional Configuration

```env
# Server settings
PORT=3001
NODE_ENV=development
FRONTEND_URL="http://localhost:3000"

# Rate limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## Features Available

### Core Agent Capabilities
- ✅ Natural language conversation
- ✅ Requirement analysis
- ✅ PRD generation
- ✅ User story creation
- ✅ Context management

### UI Features
- ✅ Clean, responsive interface
- ✅ Real-time chat with agent
- ✅ Project management
- ✅ Document viewer
- ✅ Dashboard with metrics

### SaaS Infrastructure
- ✅ API rate limiting
- ✅ Input validation
- ✅ Error handling
- ✅ Health monitoring
- 🚧 User authentication (basic structure)
- 🚧 Subscription management (planned)

## Usage Examples

### 1. Start a Chat Session

Visit http://localhost:3000/chat and try these prompts:

```
"Help me create a PRD for a mobile fitness app"
"Generate user stories for an e-commerce checkout process"
"What are the key requirements for a social media platform?"
```

### 2. API Usage

```bash
# Chat with the agent
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Help me with product requirements",
    "userId": "user123",
    "projectId": "project1"
  }'

# Generate PRD
curl -X POST http://localhost:3001/api/generate-prd \
  -H "Content-Type: application/json" \
  -d '{
    "projectData": {
      "name": "My App",
      "description": "A productivity app"
    },
    "requirements": ["User authentication", "Task management"]
  }'
```

## Development

### Project Structure

```
prd_ai/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── ...
├── backend/           # Node.js API
│   ├── core/         # Agent logic
│   ├── middleware/   # Express middleware
│   └── prisma/       # Database schema
├── docs/             # Documentation
└── tests/            # Test files
```

### Available Scripts

```bash
# Development
npm run dev                 # Start both servers
npm run backend:dev         # Backend only
npm run frontend:dev        # Frontend only

# Building
npm run build              # Build both
npm run frontend:build     # Frontend only
npm run backend:build      # Backend only

# Testing
npm test                   # Run all tests
npm run backend:test       # Backend tests
npm run frontend:test      # Frontend tests
```

## Troubleshooting

### Common Issues

1. **OpenAI API Key Missing**
   - Ensure `OPENAI_API_KEY` is set in `.env`
   - Verify the API key is valid and has sufficient credits

2. **Port Already in Use**
   - Check if ports 3000/3001 are available
   - Update `PORT` in `.env` if needed

3. **Database Connection Issues**
   - For development, the app works without a database
   - Check `DATABASE_URL` if using PostgreSQL

### Getting Help

- Check the [Architecture Documentation](./architecture.md)
- Review the [API Documentation](../backend/README.md)
- Open an issue in the repository

## Next Steps

1. **Customize the Agent**: Modify `backend/core/agent.js` to add domain-specific knowledge
2. **Add Authentication**: Implement user registration and login
3. **Database Integration**: Connect to PostgreSQL for persistent storage
4. **Deploy**: Use Docker or cloud platforms for production deployment

Happy building! 🚀