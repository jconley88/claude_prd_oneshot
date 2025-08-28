const OpenAI = require('openai');
const { v4: uuidv4 } = require('uuid');

class ProductManagerAgent {
  constructor(apiKey) {
    this.openai = apiKey ? new OpenAI({ apiKey }) : null;
    this.context = new Map();
    this.templates = this.initializeTemplates();
    this.demoMode = !apiKey;
  }

  initializeTemplates() {
    return {
      prd: {
        sections: [
          'Executive Summary',
          'Problem Statement', 
          'Goals and Objectives',
          'User Stories',
          'Requirements',
          'Success Metrics',
          'Timeline',
          'Risks and Mitigation'
        ]
      },
      userStory: {
        format: 'As a [user type], I want [functionality] so that [benefit]'
      },
      requirements: {
        categories: ['Functional', 'Non-Functional', 'Technical', 'Business']
      }
    };
  }

  async processUserInput(userId, projectId, input, conversationHistory = []) {
    try {
      const context = this.getContext(userId, projectId);
      
      if (this.demoMode) {
        return this.generateDemoResponse(input, context);
      }
      
      const systemPrompt = this.buildSystemPrompt(context);
      
      const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory,
        { role: 'user', content: input }
      ];

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4',
        messages,
        temperature: 0.7,
        max_tokens: 2000
      });

      const agentResponse = response.choices[0].message.content;
      const analysis = await this.analyzeResponse(agentResponse);
      
      this.updateContext(userId, projectId, input, agentResponse, analysis);

      return {
        response: agentResponse,
        analysis,
        suggestions: await this.generateSuggestions(context, agentResponse),
        nextSteps: this.getNextSteps(analysis)
      };
    } catch (error) {
      console.error('Agent processing error:', error);
      throw new Error('Failed to process user input');
    }
  }

  buildSystemPrompt(context) {
    return `You are an expert Product Manager AI assistant. Your role is to:

1. Analyze product requirements and provide strategic guidance
2. Generate comprehensive PRDs (Product Requirements Documents)
3. Create detailed user stories and acceptance criteria
4. Identify potential risks and suggest mitigation strategies
5. Provide market insights and competitive analysis
6. Guide sprint planning and feature prioritization

Current project context: ${JSON.stringify(context, null, 2)}

Guidelines:
- Ask clarifying questions when requirements are unclear
- Provide structured, actionable recommendations
- Use industry best practices for product management
- Be concise but thorough in your responses
- Suggest templates and frameworks when appropriate

Always maintain a professional, consultative tone while being approachable and helpful.`;
  }

  async analyzeResponse(response) {
    const analysisPrompt = `Analyze this product management response and categorize it:

Response: "${response}"

Provide analysis in JSON format:
{
  "type": "question|recommendation|documentation|analysis",
  "confidence": 0-100,
  "topics": ["topic1", "topic2"],
  "actionItems": ["action1", "action2"],
  "requiresUserInput": true/false
}`;

    try {
      const analysis = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: analysisPrompt }],
        temperature: 0.3
      });

      return JSON.parse(analysis.choices[0].message.content);
    } catch (error) {
      return {
        type: 'general',
        confidence: 50,
        topics: [],
        actionItems: [],
        requiresUserInput: false
      };
    }
  }

  async generatePRD(projectData, requirements) {
    if (this.demoMode) {
      return `# Product Requirements Document: ${projectData.name}

## Executive Summary
${projectData.description || 'This project aims to deliver a comprehensive solution that addresses key user needs and business objectives.'}

## Problem Statement
The current market lacks a solution that effectively addresses:
- User pain points in the target domain
- Integration challenges with existing systems
- Scalability and performance requirements

## Goals and Objectives
1. **User Experience**: Improve user satisfaction and engagement
2. **Performance**: Deliver fast, reliable functionality
3. **Scalability**: Support growing user base and feature set
4. **Business Impact**: Drive measurable business value

## User Stories
${requirements.map((req, index) => `### User Story ${index + 1}
As a user, I want ${req.toLowerCase()} so that I can achieve my goals efficiently.

**Acceptance Criteria:**
- Feature is accessible and intuitive
- Performance meets defined standards
- Integration works seamlessly`).join('\n\n')}

## Requirements
### Functional Requirements
${requirements.map(req => `- ${req}`).join('\n')}

### Non-Functional Requirements
- Response time < 2 seconds
- 99.9% uptime availability
- Support for 10,000+ concurrent users
- WCAG 2.1 AA accessibility compliance

## Success Metrics
- User satisfaction score: Target 4.5/5
- Task completion rate: Target 95%
- System uptime: Target 99.9%
- Page load time: Target < 2 seconds

## Timeline
- **Phase 1**: Planning and Design (2-3 weeks)
- **Phase 2**: Development (6-8 weeks)
- **Phase 3**: Testing and QA (2-3 weeks)
- **Phase 4**: Deployment and Launch (1-2 weeks)

## Risks and Mitigation
1. **Technical Risk**: Integration complexity
   - Mitigation: Early prototyping and technical validation

2. **User Adoption Risk**: Feature acceptance
   - Mitigation: User testing and iterative feedback

3. **Timeline Risk**: Development delays
   - Mitigation: Agile methodology with regular checkpoints

---
*This PRD was generated in demo mode. Connect an OpenAI API key for customized, AI-powered document generation.*`;
    }

    const prdPrompt = `Generate a comprehensive Product Requirements Document (PRD) based on:

Project: ${projectData.name}
Description: ${projectData.description}
Requirements: ${JSON.stringify(requirements, null, 2)}

Structure the PRD with these sections:
${this.templates.prd.sections.map(section => `- ${section}`).join('\n')}

Format as markdown with clear headers and detailed content for each section.`;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prdPrompt }],
      temperature: 0.5,
      max_tokens: 4000
    });

    return response.choices[0].message.content;
  }

  async generateUserStories(requirements) {
    const prompt = `Convert these requirements into detailed user stories:

Requirements: ${JSON.stringify(requirements, null, 2)}

Format: ${this.templates.userStory.format}

Include acceptance criteria for each story.`;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.6
    });

    return response.choices[0].message.content;
  }

  async generateSuggestions(context, response) {
    return [
      'Consider creating user personas for better requirement clarity',
      'Define success metrics early in the planning process',
      'Schedule stakeholder review sessions',
      'Identify technical dependencies and risks'
    ];
  }

  getNextSteps(analysis) {
    const baseSteps = [];
    
    if (analysis.requiresUserInput) {
      baseSteps.push('Provide additional information requested');
    }
    
    if (analysis.topics.includes('requirements')) {
      baseSteps.push('Review and validate requirements');
    }
    
    if (analysis.actionItems.length > 0) {
      baseSteps.push('Address identified action items');
    }

    return baseSteps.length > 0 ? baseSteps : ['Continue with current discussion'];
  }

  getContext(userId, projectId) {
    const key = `${userId}-${projectId}`;
    return this.context.get(key) || { userId, projectId, interactions: [], metadata: {} };
  }

  updateContext(userId, projectId, input, response, analysis) {
    const key = `${userId}-${projectId}`;
    const context = this.getContext(userId, projectId);
    
    context.interactions.push({
      id: uuidv4(),
      timestamp: new Date(),
      input,
      response,
      analysis
    });
    
    context.lastUpdated = new Date();
    this.context.set(key, context);
  }

  clearContext(userId, projectId) {
    const key = `${userId}-${projectId}`;
    this.context.delete(key);
  }

  generateDemoResponse(input, context) {
    const demoResponses = {
      prd: `I understand you want to work on: "${input}". Let me help you break this down:

**Initial Analysis**: This looks like it involves product planning and requirements gathering.

**Next Steps**: I recommend we start by:
- Defining the problem statement clearly
- Identifying key stakeholders and their needs
- Setting measurable success criteria

**Questions for you**:
- What's the main problem this aims to solve?
- Who are the primary users?
- What's the expected timeline?

Would you like me to help you create a structured PRD for this, or would you prefer to start with user story mapping?

*Note: This is a demo response. Connect an OpenAI API key for full functionality.*`,
      
      requirements: `Great question about requirements! Here's how I'd approach this:

**Functional Requirements**:
- User authentication and authorization
- Core feature functionality
- Data management and persistence
- Integration with external systems

**Non-Functional Requirements**:
- Performance (response time < 2 seconds)
- Security (data encryption, secure authentication)
- Scalability (handle 10,000+ concurrent users)
- Accessibility (WCAG 2.1 AA compliance)

**Technical Requirements**:
- Browser compatibility
- Mobile responsiveness
- API documentation
- Backup and recovery procedures

Would you like me to elaborate on any of these categories or help you prioritize them?

*Note: This is a demo response. Connect an OpenAI API key for full functionality.*`,
      
      default: `I understand you're asking about: "${input}"

As your Product Manager AI assistant, I can help with:
- ✅ Creating comprehensive PRDs
- ✅ Generating detailed user stories
- ✅ Analyzing requirements and dependencies
- ✅ Strategic planning and roadmap development
- ✅ Risk assessment and mitigation strategies

To provide you with the most accurate and helpful response, could you share more details about:
1. The specific product or feature you're working on
2. Your target users or market
3. Key business objectives

This will help me tailor my recommendations to your specific needs.

*Note: This is a demo response. Connect an OpenAI API key for full functionality.*`
    };

    let responseKey = 'default';
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('prd') || lowerInput.includes('product requirement')) {
      responseKey = 'prd';
    } else if (lowerInput.includes('requirement') || lowerInput.includes('spec')) {
      responseKey = 'requirements';
    }

    this.updateContext(context.userId, context.projectId, input, demoResponses[responseKey], {
      type: 'demo',
      confidence: 80,
      topics: [responseKey],
      actionItems: ['Provide more details about your project'],
      requiresUserInput: true
    });

    return {
      response: demoResponses[responseKey],
      analysis: {
        type: 'demo',
        confidence: 80,
        topics: [responseKey],
        actionItems: ['Provide more details about your project'],
        requiresUserInput: true
      },
      suggestions: [
        'Add your OpenAI API key for full AI capabilities',
        'Provide more context about your specific project',
        'Consider starting with a problem statement',
        'Define your target users and their needs'
      ],
      nextSteps: ['Provide additional project details', 'Set up OpenAI API key for enhanced responses']
    };
  }
}

module.exports = ProductManagerAgent;