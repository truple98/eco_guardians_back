/**
 * achievement.model.ts
 *
 * Achievement 테이블 모델
 */

import { db } from '../config';
import { Achievement } from '../types';

class AchievementModel {
  /**
   * 업적 생성
   */
  async create(userId: string, achievementCode: string): Promise<Achievement | null> {
    try {
      const result = await db.query(
        `INSERT INTO achievements (user_id, achievement_code)
         VALUES ($1, $2)
         RETURNING *`,
        [userId, achievementCode]
      );
      return result.rows[0];
    } catch (error: any) {
      // 중복 업적은 무시
      if (error.code === '23505') {
        return null;
      }
      throw error;
    }
  }

  /**
   * 사용자의 모든 업적 조회
   */
  async findByUserId(userId: string): Promise<Achievement[]> {
    const result = await db.query(
      `SELECT * FROM achievements
       WHERE user_id = $1
       ORDER BY unlocked_at DESC`,
      [userId]
    );
    return result.rows;
  }

  /**
   * 특정 업적 보유 여부 확인
   */
  async hasAchievement(userId: string, achievementCode: string): Promise<boolean> {
    const result = await db.query(
      `SELECT * FROM achievements
       WHERE user_id = $1 AND achievement_code = $2`,
      [userId, achievementCode]
    );
    return result.rows.length > 0;
  }

  /**
   * 사용자의 업적 개수 조회
   */
  async countByUserId(userId: string): Promise<number> {
    const result = await db.query(
      'SELECT COUNT(*) FROM achievements WHERE user_id = $1',
      [userId]
    );
    return parseInt(result.rows[0].count);
  }
}

export default new AchievementModel();
