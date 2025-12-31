/**
 * auth.middleware.ts
 *
 * JWT 인증 미들웨어
 */

import { Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.util';
import { AuthRequest } from '../types';

const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction): void => {
  try {
    // Authorization 헤더에서 토큰 추출
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        success: false,
        error: {
          code: 'NO_TOKEN',
          message: 'Authentication token is required',
        },
      });
      return;
    }

    const token = authHeader.substring(7);

    // 토큰 검증
    const decoded = verifyToken(token);

    // 요청 객체에 사용자 정보 추가
    req.user = {
      id: decoded.userId,
      userId: decoded.userId,
      email: decoded.email,
    };

    next();
  } catch (err) {
    res.status(401).json({
      success: false,
      error: {
        code: 'INVALID_TOKEN',
        message: 'Invalid or expired token',
      },
    });
  }
};

export default authMiddleware;
