/**
 * auth.routes.ts
 *
 * 인증 관련 라우트
 */

import { Router } from 'express';
import authController from '../controllers/auth.controller';

const router = Router();

// POST /api/auth/signup - 회원가입
router.post('/signup', authController.signup.bind(authController));

// POST /api/auth/login - 로그인
router.post('/login', authController.login.bind(authController));

// POST /api/auth/logout - 로그아웃
router.post('/logout', authController.logout.bind(authController));

export default router;
