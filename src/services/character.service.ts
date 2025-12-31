/**
 * character.service.ts
 *
 * 캐릭터 비즈니스 로직
 */

import { CharacterModel, UserModel } from '../models';
import XPService from './xp.service';
import { Character } from '../types';

interface EvolutionResult {
  evolved: boolean;
  newStage?: 1 | 2 | 3;
  stage?: 1 | 2 | 3;
  totalXP: number;
}

class CharacterService {
  /**
   * 사용자의 캐릭터 조회
   */
  async getCharacter(userId: string): Promise<Character> {
    const character = await CharacterModel.findByUserId(userId);
    if (!character) {
      throw new Error('Character not found');
    }
    return character;
  }

  /**
   * 캐릭터 상태 업데이트
   */
  async updateCharacter(userId: string, updates: Partial<Pick<Character, 'cleanliness' | 'species_type'>>): Promise<Character> {
    // 허용된 필드만 업데이트
    const allowedFields = ['cleanliness', 'species_type'];
    const filteredUpdates: Partial<Pick<Character, 'cleanliness' | 'species_type'>> = {};

    Object.keys(updates).forEach(key => {
      if (allowedFields.includes(key)) {
        const typedKey = key as keyof typeof filteredUpdates;
        filteredUpdates[typedKey] = updates[typedKey] as any;
      }
    });

    return await CharacterModel.update(userId, filteredUpdates);
  }

  /**
   * XP 추가 및 진화 체크
   */
  async addXP(userId: string, xp: number): Promise<EvolutionResult> {
    // 사용자 XP 추가
    const user = await UserModel.addXP(userId, xp);

    // 현재 단계 계산
    const newStage = XPService.getStageFromXP(user.total_xp);

    // 캐릭터 진화 단계 업데이트
    const character = await CharacterModel.findByUserId(userId);
    if (!character) {
      throw new Error('Character not found');
    }

    if (character.stage < newStage) {
      await CharacterModel.updateStage(userId, newStage);
      return { evolved: true, newStage, totalXP: user.total_xp };
    }

    return { evolved: false, stage: character.stage, totalXP: user.total_xp };
  }

  /**
   * 청결도 증가
   */
  async increaseCleanliness(userId: string, amount: number = 1): Promise<Character> {
    const character = await CharacterModel.findByUserId(userId);
    if (!character) {
      throw new Error('Character not found');
    }

    const newCleanliness = Math.min(100, character.cleanliness + amount);

    return await CharacterModel.updateCleanliness(userId, newCleanliness);
  }
}

export default new CharacterService();
