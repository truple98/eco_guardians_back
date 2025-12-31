/**
 * user.routes.ts
 *
 * 사용자 관련 라우트
 */

import { Router } from 'express';
import userController from '../controllers/user.controller';
import authMiddleware from '../middlewares/auth.middleware';

const router = Router();

// 모든 라우트에 인증 필수
router.use(authMiddleware);

// GET /api/users/me - 내 정보 조회
router.get('/me', userController.getMe.bind(userController));

// GET /api/users/:id - 사용자 조회
router.get('/:id', userController.getUser.bind(userController));

// PUT /api/users/:id - 사용자 정보 수정
router.put('/:id', userController.updateUser.bind(userController));

export default router;
