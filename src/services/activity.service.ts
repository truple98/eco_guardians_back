/**
 * activity.service.ts
 *
 * 활동 비즈니스 로직
 */

import { ActivityModel, AchievementModel } from '../models';
import type { ActivityCreateData, ActivityStats } from '../models/activity.model';
import CharacterService from './character.service';
import XPService from './xp.service';
import { ACHIEVEMENT_CODES } from '../utils/constants';
import { Activity, PaginationOptions } from '../types';

interface ActivityCreateResult {
  activity: Activity;
  xpGained: number;
  evolution: {
    evolved: boolean;
    newStage?: 1 | 2 | 3;
    stage?: 1 | 2 | 3;
    totalXP: number;
  };
}

class ActivityService {
  /**
   * 새 활동 생성
   */
  async create(activityData: ActivityCreateData): Promise<ActivityCreateResult> {
    // 1. 활동 저장
    const activity = await ActivityModel.create(activityData);

    // 2. XP 계산 및 캐릭터 업데이트
    const xp = XPService.calculate({ activity_type: activityData.activityType, quantity: activityData.quantity });
    const evolutionResult = await CharacterService.addXP(activityData.userId, xp);

    // 3. 청결도 증가
    await CharacterService.increaseCleanliness(activityData.userId, 1);

    // 4. 업적 체크
    await this._checkAchievements(activityData.userId);

    return {
      activity,
      xpGained: xp,
      evolution: evolutionResult,
    };
  }

  /**
   * 사용자별 활동 조회
   */
  async findByUserId(userId: string, options: PaginationOptions = {}): Promise<{ rows: Activity[]; total: number }> {
    return await ActivityModel.findByUserId(userId, options);
  }

  /**
   * 활동 통계 조회
   */
  async getStats(userId: string): Promise<ActivityStats> {
    return await ActivityModel.getStatsByUserId(userId);
  }

  /**
   * 특정 활동 조회
   */
  async findById(id: string): Promise<Activity> {
    const activity = await ActivityModel.findById(id);
    if (!activity) {
      throw new Error('Activity not found');
    }
    return activity;
  }

  /**
   * 업적 체크 및 부여
   */
  async _checkAchievements(userId: string): Promise<void> {
    const stats = await ActivityModel.getStatsByUserId(userId);
    const totalTrash = parseInt(stats.total_trash) || 0;
    const pickCount = parseInt(stats.pick_count) || 0;

    // 첫 줍기
    if (pickCount >= 1) {
      await AchievementModel.create(userId, ACHIEVEMENT_CODES.FIRST_PICK);
    }

    // 쓰레기 10개 수거
    if (totalTrash >= 10) {
      await AchievementModel.create(userId, ACHIEVEMENT_CODES.TRASH_10);
    }

    // 쓰레기 100개 수거
    if (totalTrash >= 100) {
      await AchievementModel.create(userId, ACHIEVEMENT_CODES.TRASH_100);
    }

    // 쓰레기 1000개 수거
    if (totalTrash >= 1000) {
      await AchievementModel.create(userId, ACHIEVEMENT_CODES.TRASH_1000);
    }
  }
}

export default new ActivityService();
