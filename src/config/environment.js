// Environment configuration for the frontend

export const config = {
  // API Configuration
  API_URL: import.meta.env.VITE_API_URL || '/api',
  
  // Development flags
  NODE_ENV: import.meta.env.VITE_NODE_ENV || import.meta.env.NODE_ENV || 'development',
  
  // Feature flags
  ENABLE_MOCK_DATA: import.meta.env.VITE_ENABLE_MOCK_DATA === 'true',
  
  // Other configuration
  APP_NAME: 'WhatsApp Job Portal',
  APP_VERSION: '1.0.0',
};

export default config;
