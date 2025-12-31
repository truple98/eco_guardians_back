/**
 * character.routes.ts
 *
 * 캐릭터 관련 라우트
 */

import { Router } from 'express';
import characterController from '../controllers/character.controller';
import authMiddleware from '../middlewares/auth.middleware';

const router = Router();

// 모든 라우트에 인증 필수
router.use(authMiddleware);

// GET /api/characters - 내 캐릭터 조회
router.get('/', characterController.getMyCharacter.bind(characterController));

// PUT /api/characters - 캐릭터 업데이트
router.put('/', characterController.updateCharacter.bind(characterController));

// GET /api/characters/achievements - 내 업적 목록
router.get('/achievements', characterController.getMyAchievements.bind(characterController));

export default router;
