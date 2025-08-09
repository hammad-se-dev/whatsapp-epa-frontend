# Environment Setup

This document explains how to configure the frontend environment variables for the WhatsApp Job Portal.

## Environment Variables

The frontend uses Vite's environment variable system. Create a `.env.local` file in the frontend directory for local development.

### Available Variables

```bash
# API Configuration
VITE_API_URL=http://localhost:3001/api

# Development flags
VITE_NODE_ENV=development

# Feature flags
VITE_ENABLE_MOCK_DATA=false
```

### Configuration Details

#### `VITE_API_URL`

- **Default**: `/api` (relative path)
- **Description**: Base URL for all API requests
- **Examples**:
  - Development: `http://localhost:3001/api`
  - Production: `https://your-domain.com/api`

#### `VITE_NODE_ENV`

- **Default**: `development`
- **Description**: Environment mode
- **Values**: `development`, `production`, `test`

#### `VITE_ENABLE_MOCK_DATA`

- **Default**: `false`
- **Description**: Enable mock data fallback when API calls fail
- **Values**: `true`, `false`

## Setup Instructions

1. **Copy the example file**:

   ```bash
   cp .env.local.example .env.local
   ```

2. **Edit the variables** according to your environment:

   ```bash
   # For development with local backend
   VITE_API_URL=http://localhost:3001/api
   VITE_NODE_ENV=development
   VITE_ENABLE_MOCK_DATA=false
   ```

3. **Restart the development server** after making changes:
   ```bash
   npm run dev
   ```

## Configuration Usage

The configuration is centralized in `src/config/environment.js` and can be imported:

```javascript
import config from "../config/environment.js";

console.log("API URL:", config.API_URL);
console.log("Environment:", config.NODE_ENV);
```

## Backend Integration

Make sure the backend is running on the configured port (default: 3001) and the CORS settings allow your frontend origin.

Backend CORS configuration should include:

```javascript
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);
```

## Troubleshooting

### Common Issues

1. **API calls failing with CORS errors**:

   - Ensure backend CORS is configured correctly
   - Check that `VITE_API_URL` matches the backend URL

2. **Environment variables not updating**:

   - Restart the Vite development server
   - Ensure variables start with `VITE_`

3. **Backend connection issues**:
   - Verify backend is running on the correct port
   - Check network connectivity
   - Verify API endpoints are accessible

### Debug Mode

To enable debug logging, set:

```bash
VITE_NODE_ENV=development
```

This will show more detailed error messages and API request logs in the browser console.
