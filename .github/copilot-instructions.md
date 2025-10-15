# IdentityNow Mock API Server

## Project Overview

This is a Node.js TypeScript Express server for mocking IdentityNow APIs with realistic sample data, OAuth2 authentication, CORS support, comprehensive testing, and Docker containerization.

## Development Status

✅ **COMPLETED** - Full project setup and implementation

- Complete project scaffolding with TypeScript configuration
- All dependencies installed and working
- Comprehensive mock data for all IdentityNow entity types
- Complete API endpoint implementations
- TypeScript compilation successful
- Development and production servers operational
- VS Code tasks configured for build and development workflows

## Technical Stack

- **Runtime**: Node.js 18+
- **Language**: TypeScript with strict type checking
- **Framework**: Express.js with middleware stack
- **Testing**: Jest with comprehensive coverage
- **Code Quality**: ESLint + Prettier
- **Containerization**: Docker with multi-stage builds
- **Development**: Hot reload with ts-node-dev

## Key Features Implemented

### API Coverage

- OAuth2 token endpoint (`/api/oauth/token`)
- Universal search (`/api/v3/search`)
- Identity management (`/api/v3/identities`)
- Access profiles (`/api/v3/access-profiles`)
- Role management (`/api/v3/roles`)
- Entitlements (`/api/v3/entitlements`)
- Identity profiles with attribute mappings (`/api/v3/identity-profiles`)
- Historical events and audit trails (`/api/v3/historical-identities/:id/events`)
- Health monitoring (`/api/health`)

### Mock Data

- 2 realistic sample identities (Nicholas Irving, Peter Smith)
- Complete access profiles and role definitions
- Entitlements with proper Active Directory structure
- Historical events demonstrating identity lifecycle
- Identity profile with attribute transformation mappings

### Development Experience

- Response delay simulation for realistic testing
- Comprehensive error handling with IdentityNow-style responses
- CORS configuration for web application development
- TypeScript interfaces matching actual IdentityNow API structure
- Structured logging and health monitoring

## Getting Started

```bash
# Install dependencies
npm install

# Development server with hot reload
npm run dev

# Production build and start
npm run build
npm start

# Run tests
npm test

# Docker deployment
npm run docker:build
npm run docker:run
```

## Integration Notes

This mock server is designed to integrate seamlessly with:

- IdentityNow MCP (Model Context Protocol) servers
- Frontend applications requiring IdentityNow data
- Testing frameworks and CI/CD pipelines
- Development environments without IdentityNow access

The API responses match actual IdentityNow API formats for drop-in compatibility.
