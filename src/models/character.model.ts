/**
 * character.model.ts
 *
 * Character 테이블 모델
 */

import { db } from '../config';
import { Character } from '../types';

class CharacterModel {
  /**
   * 캐릭터 생성
   */
  async create(userId: string, speciesType: string = 'ocean_turtle'): Promise<Character> {
    const result = await db.query(
      `INSERT INTO characters (user_id, species_type)
       VALUES ($1, $2)
       RETURNING *`,
      [userId, speciesType]
    );
    return result.rows[0];
  }

  /**
   * 사용자의 캐릭터 조회
   */
  async findByUserId(userId: string): Promise<Character | undefined> {
    const result = await db.query(
      'SELECT * FROM characters WHERE user_id = $1',
      [userId]
    );
    return result.rows[0];
  }

  /**
   * 캐릭터 업데이트
   */
  async update(userId: string, updates: Partial<Pick<Character, 'cleanliness' | 'species_type'>>): Promise<Character> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    Object.keys(updates).forEach(key => {
      fields.push(`${key} = $${paramCount}`);
      values.push(updates[key as keyof typeof updates]);
      paramCount++;
    });

    fields.push('updated_at = NOW()');
    values.push(userId);

    const result = await db.query(
      `UPDATE characters SET ${fields.join(', ')} WHERE user_id = $${paramCount} RETURNING *`,
      values
    );
    return result.rows[0];
  }

  /**
   * 진화 단계 업데이트
   */
  async updateStage(userId: string, stage: 1 | 2 | 3): Promise<Character> {
    const result = await db.query(
      `UPDATE characters
       SET stage = $1, updated_at = NOW()
       WHERE user_id = $2
       RETURNING *`,
      [stage, userId]
    );
    return result.rows[0];
  }

  /**
   * 청결도 업데이트
   */
  async updateCleanliness(userId: string, cleanliness: number): Promise<Character> {
    const result = await db.query(
      `UPDATE characters
       SET cleanliness = $1, updated_at = NOW()
       WHERE user_id = $2
       RETURNING *`,
      [cleanliness, userId]
    );
    return result.rows[0];
  }
}

export default new CharacterModel();
