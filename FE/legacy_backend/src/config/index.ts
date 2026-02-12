
import dotenv from 'dotenv';
dotenv.config();

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  db: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/pow_db'
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'super-secret-key',
    expiry: '7d'
  }
};
