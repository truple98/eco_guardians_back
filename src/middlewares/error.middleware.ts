/**
 * error.middleware.ts
 *
 * 글로벌 에러 핸들러 미들웨어
 */

import { Request, Response, NextFunction } from 'express';

class AppError extends Error {
  statusCode: number;
  code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

// 글로벌 에러 핸들러
const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction): void => {
  // 개발 환경에서는 전체 스택 출력
  if (process.env.NODE_ENV === 'development') {
    console.error('Error Stack:', err.stack);
  }

  // AppError인 경우
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.code,
        message: err.message,
      },
    });
    return;
  }

  // Database 에러
  if (err.code === '23505') { // PostgreSQL unique violation
    res.status(409).json({
      success: false,
      error: {
        code: 'DUPLICATE_ENTRY',
        message: 'Duplicate entry',
      },
    });
    return;
  }

  // JWT 에러
  if (err.name === 'JsonWebTokenError') {
    res.status(401).json({
      success: false,
      error: {
        code: 'INVALID_TOKEN',
        message: 'Invalid authentication token',
      },
    });
    return;
  }

  if (err.name === 'TokenExpiredError') {
    res.status(401).json({
      success: false,
      error: {
        code: 'TOKEN_EXPIRED',
        message: 'Authentication token expired',
      },
    });
    return;
  }

  // 기타 예상하지 못한 에러
  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: process.env.NODE_ENV === 'production'
        ? 'Internal server error'
        : err.message,
    },
  });
};

export { AppError, errorHandler };
