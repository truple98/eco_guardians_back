/**
 * xp.service.ts
 *
 * 경험치 계산 서비스
 */

import { XP_CONFIG } from '../utils/constants';
import { Activity } from '../types';

class XPService {
  /**
   * 활동에서 획득할 XP 계산
   */
  calculate(activity: Pick<Activity, 'activity_type' | 'quantity'>): number {
    const { activity_type, quantity = 1 } = activity;

    if (activity_type === 'pick') {
      return XP_CONFIG.PICK_BASE * quantity;
    }

    if (activity_type === 'throw') {
      return XP_CONFIG.THROW_BONUS;
    }

    return 0;
  }

  /**
   * 총 XP로 현재 단계 계산
   */
  getStageFromXP(totalXP: number): 1 | 2 | 3 {
    if (totalXP >= XP_CONFIG.EVOLUTION_THRESHOLDS[3]) return 3;
    if (totalXP >= XP_CONFIG.EVOLUTION_THRESHOLDS[2]) return 2;
    return 1;
  }

  /**
   * 다음 단계까지 필요한 XP
   */
  getXPToNextStage(currentXP: number, currentStage: 1 | 2 | 3): number {
    if (currentStage >= 3) return 0;

    const nextStageThreshold = XP_CONFIG.EVOLUTION_THRESHOLDS[(currentStage + 1) as 2 | 3];
    return Math.max(0, nextStageThreshold - currentXP);
  }
}

export default new XPService();
