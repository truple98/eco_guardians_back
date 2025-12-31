/**
 * jwt.util.ts
 *
 * JWT 생성/검증 유틸리티
 */

import jwt from 'jsonwebtoken';
import { jwtConfig } from '../config';
import { JwtPayload } from '../types';

/**
 * JWT 토큰 생성
 */
export const generateToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, jwtConfig.secret, {
    expiresIn: jwtConfig.expiresIn as string,
  } as jwt.SignOptions);
};

/**
 * JWT 토큰 검증
 */
export const verifyToken = (token: string): JwtPayload => {
  try {
    return jwt.verify(token, jwtConfig.secret) as JwtPayload;
  } catch (error) {
    throw new Error('Invalid token');
  }
};
