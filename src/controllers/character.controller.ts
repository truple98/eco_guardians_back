/**
 * character.controller.ts
 *
 * 캐릭터 관련 API 컨트롤러
 */

import { Response } from 'express';
import CharacterService from '../services/character.service';
import { AchievementModel } from '../models';
import { success, error } from '../utils/response.util';
import { AuthRequest } from '../types';

class CharacterController {
  /**
   * GET /api/characters
   * 내 캐릭터 조회
   */
  async getMyCharacter(req: AuthRequest, res: Response): Promise<void> {
    try {
      const character = await CharacterService.getCharacter(req.user!.userId);

      res.json(success(character));
    } catch (err: any) {
      if (err.message === 'Character not found') {
        res.status(404).json(error('CHARACTER_NOT_FOUND', err.message));
        return;
      }
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }

  /**
   * PUT /api/characters
   * 캐릭터 업데이트
   */
  async updateCharacter(req: AuthRequest, res: Response): Promise<void> {
    try {
      const updatedCharacter = await CharacterService.updateCharacter(req.user!.userId, req.body);

      res.json(success(updatedCharacter, 'Character updated'));
    } catch (err: any) {
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }

  /**
   * GET /api/characters/achievements
   * 내 업적 목록 조회
   */
  async getMyAchievements(req: AuthRequest, res: Response): Promise<void> {
    try {
      const achievements = await AchievementModel.findByUserId(req.user!.userId);

      res.json(success(achievements));
    } catch (err: any) {
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }
}

export default new CharacterController();
