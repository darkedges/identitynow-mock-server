# Mock IdentityNow API Server

A TypeScript Express server that mocks SailPoint IdentityNow APIs for development and testing purposes.

## Features

- 🚀 Complete mock implementation of IdentityNow APIs
- 🔐 OAuth2 token authentication simulation
- 📊 Realistic sample data for testing
- 🌐 CORS support for web development
- 🐳 Docker support for easy deployment
- 🧪 Comprehensive test suite
- 📝 TypeScript for type safety

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. The mock API server will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /oauth/token` - Get OAuth2 access token

### Identities
- `GET /v3/search` - Search identities
- `GET /v3/identities/{id}` - Get identity by ID
- `GET /v3/identities/{id}/access-items` - Get identity access items

### Access Profiles
- `GET /v2025/access-profiles` - List access profiles
- `GET /v3/search` - Search access profiles

### Roles
- `GET /v2025/roles` - List roles
- `GET /v3/search` - Search roles

### Entitlements
- `GET /beta/entitlements` - List entitlements
- `GET /beta/entitlements/{id}` - Get entitlement by ID

### Identity Profiles
- `GET /v3/identity-profiles` - List identity profiles
- `GET /v3/identity-profiles/{id}` - Get identity profile by ID

### Events
- `GET /beta/search/events` - Search audit events

## Configuration

Environment variables:
- `PORT` - Server port (default: 3000)
- `RESPONSE_DELAY` - Artificial delay in ms (default: 100)
- `ENABLE_CORS` - Enable CORS (default: true)

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Lint code
- `npm run format` - Format code

## Docker

Build and run with Docker:
```bash
npm run docker:build
npm run docker:run
```

## Testing

The server includes realistic mock data that mimics actual IdentityNow responses, making it perfect for:
- MCP client development
- Integration testing
- API exploration
- Development without IdentityNow access

## License

MIT