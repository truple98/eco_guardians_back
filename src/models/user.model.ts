/**
 * user.model.ts
 *
 * User 테이블 모델
 */

import { db } from '../config';
import { User } from '../types';

class UserModel {
  /**
   * 사용자 생성
   */
  async create(email: string, passwordHash: string, nickname: string): Promise<User> {
    const result = await db.query(
      `INSERT INTO users (email, password_hash, nickname)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [email, passwordHash, nickname]
    );
    return result.rows[0];
  }

  /**
   * 이메일로 사용자 찾기
   */
  async findByEmail(email: string): Promise<User | undefined> {
    const result = await db.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0];
  }

  /**
   * ID로 사용자 찾기
   */
  async findById(id: string): Promise<Omit<User, 'password_hash'> | undefined> {
    const result = await db.query(
      'SELECT id, email, nickname, total_xp, level, created_at, updated_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  /**
   * 사용자 정보 수정
   */
  async update(id: string, updates: Partial<Pick<User, 'nickname'>>): Promise<User> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    Object.keys(updates).forEach(key => {
      fields.push(`${key} = $${paramCount}`);
      values.push(updates[key as keyof typeof updates]);
      paramCount++;
    });

    fields.push('updated_at = NOW()');
    values.push(id);

    const result = await db.query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );
    return result.rows[0];
  }

  /**
   * XP 추가
   */
  async addXP(userId: string, xp: number): Promise<Pick<User, 'id' | 'total_xp' | 'level'>> {
    const result = await db.query(
      `UPDATE users
       SET total_xp = total_xp + $1, updated_at = NOW()
       WHERE id = $2
       RETURNING id, total_xp, level`,
      [xp, userId]
    );
    return result.rows[0];
  }
}

export default new UserModel();
