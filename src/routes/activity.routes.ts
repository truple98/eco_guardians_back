/**
 * activity.routes.ts
 *
 * 활동 관련 라우트
 */

import { Router } from 'express';
import activityController from '../controllers/activity.controller';
import authMiddleware from '../middlewares/auth.middleware';

const router = Router();

// 모든 라우트에 인증 필수
router.use(authMiddleware);

// POST /api/activities - 활동 생성
router.post('/', activityController.create.bind(activityController));

// GET /api/activities - 내 활동 목록
router.get('/', activityController.getMyActivities.bind(activityController));

// GET /api/activities/stats - 내 활동 통계
router.get('/stats', activityController.getMyStats.bind(activityController));

// GET /api/activities/:id - 특정 활동 조회
router.get('/:id', activityController.getById.bind(activityController));

export default router;
