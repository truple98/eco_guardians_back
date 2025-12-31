/**
 * hash.util.ts
 *
 * 비밀번호 해싱 유틸리티
 */

import bcrypt from 'bcryptjs';

/**
 * 비밀번호 해싱
 */
export const hashPassword = async (password: string): Promise<string> => {
  return await bcrypt.hash(password, 10);
};

/**
 * 비밀번호 비교
 */
export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return await bcrypt.compare(password, hash);
};
