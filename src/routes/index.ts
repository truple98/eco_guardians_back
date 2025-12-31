/**
 * index.ts
 *
 * 모든 라우트 통합
 */

import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import activityRoutes from './activity.routes';
import characterRoutes from './character.routes';

const router = Router();

// API 라우트 등록
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/activities', activityRoutes);
router.use('/characters', characterRoutes);

export default router;
