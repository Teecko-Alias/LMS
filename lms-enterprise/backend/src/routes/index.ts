import { Router } from 'express';
import authRoutes from './auth';
import courseRoutes from './courses';
import enrollmentRoutes from './enrollments';
import userRoutes from './users';

const router = Router();

// Mount routes
router.use('/auth', authRoutes);
router.use('/courses', courseRoutes);
router.use('/enrollments', enrollmentRoutes);
router.use('/users', userRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'LMS API is running',
    timestamp: new Date().toISOString(),
  });
});

// API version info
router.get('/version', (req, res) => {
  res.json({
    success: true,
    version: '1.0.0',
    name: 'Enterprise LMS API',
  });
});

export default router;
