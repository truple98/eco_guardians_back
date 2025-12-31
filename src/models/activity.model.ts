/**
 * activity.model.ts
 *
 * Activity 테이블 모델
 */

import { db } from '../config';
import { Activity, PaginationOptions } from '../types';

interface ActivityCreateData {
  userId: string;
  activityType: 'pick' | 'throw';
  trashType: 'plastic' | 'can' | 'cigarette' | 'paper' | 'glass';
  quantity: number;
  timestamp: string;
  deviceId: string;
}

interface ActivityStats {
  total_count: string;
  total_trash: string;
  pick_count: string;
  throw_count: string;
  trashByType: Array<{ trash_type: string; count: string }>;
}

class ActivityModel {
  /**
   * 활동 생성
   */
  async create(activityData: ActivityCreateData): Promise<Activity> {
    const { userId, activityType, trashType, quantity, timestamp, deviceId } = activityData;

    const result = await db.query(
      `INSERT INTO activities (user_id, activity_type, trash_type, quantity, timestamp, device_id, synced)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [userId, activityType, trashType, quantity, timestamp, deviceId, true]
    );
    return result.rows[0];
  }

  /**
   * 사용자별 활동 조회
   */
  async findByUserId(userId: string, options: PaginationOptions = {}): Promise<{ rows: Activity[]; total: number }> {
    const { limit = 20, offset = 0 } = options;

    const result = await db.query(
      `SELECT * FROM activities
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    const countResult = await db.query(
      'SELECT COUNT(*) FROM activities WHERE user_id = $1',
      [userId]
    );

    return {
      rows: result.rows,
      total: parseInt(countResult.rows[0].count),
    };
  }

  /**
   * 특정 활동 조회
   */
  async findById(id: string): Promise<Activity | undefined> {
    const result = await db.query(
      'SELECT * FROM activities WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  /**
   * 사용자 활동 통계
   */
  async getStatsByUserId(userId: string): Promise<ActivityStats> {
    const result = await db.query(
      `SELECT
        COUNT(*) as total_count,
        SUM(quantity) as total_trash,
        COUNT(CASE WHEN activity_type = 'pick' THEN 1 END) as pick_count,
        COUNT(CASE WHEN activity_type = 'throw' THEN 1 END) as throw_count
       FROM activities
       WHERE user_id = $1`,
      [userId]
    );

    const trashByType = await db.query(
      `SELECT trash_type, SUM(quantity) as count
       FROM activities
       WHERE user_id = $1
       GROUP BY trash_type`,
      [userId]
    );

    return {
      ...result.rows[0],
      trashByType: trashByType.rows,
    };
  }

  /**
   * 동기화되지 않은 활동 조회
   */
  async findUnsyncedByUserId(userId: string): Promise<Activity[]> {
    const result = await db.query(
      `SELECT * FROM activities
       WHERE user_id = $1 AND synced = false
       ORDER BY created_at ASC`,
      [userId]
    );
    return result.rows;
  }

  /**
   * 동기화 상태 업데이트
   */
  async markAsSynced(id: string): Promise<Activity> {
    const result = await db.query(
      `UPDATE activities SET synced = true WHERE id = $1 RETURNING *`,
      [id]
    );
    return result.rows[0];
  }
}

export default new ActivityModel();
export type { ActivityCreateData, ActivityStats };
