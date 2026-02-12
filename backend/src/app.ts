import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

// Module Routes (Placeholder imports)
// import authRoutes from './modules/auth/auth.routes';
// import projectRoutes from './modules/projects/projects.routes';

const app: Express = express();

// Middlewares
// Use type casting to any to bypass potential middleware signature mismatches
app.use(helmet() as any);
app.use(cors() as any);
// Fix: Use type casting to any to bypass potential middleware signature mismatch for express.json()
app.use(express.json() as any);
app.use(morgan('dev') as any);

// API Routes
app.get('/health', (req: Request, res: Response) => {
  // Use any cast to ensure status and json methods are accessible if Express types are conflicted
  (res as any).status(200).json({ status: 'UP', timestamp: new Date() });
});

// app.use('/api/v1/auth', authRoutes);
// app.use('/api/v1/projects', projectRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  (res as any).status(404).json({ message: 'Resource not found' });
});

export default app;