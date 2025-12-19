import express from 'express';
import helmet from 'helmet';
import dotenv from 'dotenv';
import morgan from 'morgan';
import cors from 'cors';
import {errorHandler} from './middlewares/errorHanlder.js';

import { adminRouter } from './routes/adminRoutes.js';
import { notificationRoute } from './routes/notificationRoute.js';

dotenv.config();

const app = express();
export default app;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Middleware
app.use(cors({
  origin: "*"
}));
app.use(express.json());
app.use(helmet());
 

if (NODE_ENV === 'development') {
  app.use(morgan('dev')); 
}

// Routes
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Removed /uploads static route - files are now in Firebase Storage

app.use('/api/v1', adminRouter);
app.use('/api/v1', notificationRoute);

// Error handler
app.use(errorHandler)