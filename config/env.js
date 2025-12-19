export const env = {
  PORT: process.env.PORT || 4000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGO_URI: process.env.MONGO_URI,
  FIREBASE_STORAGE_BUCKET: process.env.FIREBASE_STORAGE_BUCKET,
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',
  // Add other environment variables as needed
};

