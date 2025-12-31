/**
 * response.util.ts
 *
 * API 응답 포맷 유틸리티
 */

import { SuccessResponse, ErrorResponse } from '../types';

/**
 * 성공 응답
 */
export const success = <T = any>(data: T | null = null, message: string = 'Success'): SuccessResponse<T> => ({
  success: true,
  data: data as T,
  message,
});

/**
 * 에러 응답
 */
export const error = (code: string, message: string): ErrorResponse => ({
  success: false,
  error: { code, message },
});
