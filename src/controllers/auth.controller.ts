/**
 * auth.controller.ts
 *
 * 인증 관련 API 컨트롤러
 */

import { Request, Response } from 'express';
import UserService from '../services/user.service';
import { success, error } from '../utils/response.util';

class AuthController {
  /**
   * POST /api/auth/signup
   * 회원가입
   */
  async signup(req: Request, res: Response): Promise<void> {
    try {
      const { email, password, nickname } = req.body;

      // 입력 검증
      if (!email || !password || !nickname) {
        res.status(400).json(error('VALIDATION_ERROR', 'Email, password, and nickname are required'));
        return;
      }

      if (password.length < 8) {
        res.status(400).json(error('VALIDATION_ERROR', 'Password must be at least 8 characters'));
        return;
      }

      const result = await UserService.signup(email, password, nickname);

      res.status(201).json(success(result, 'User created successfully'));
    } catch (err: any) {
      if (err.message === 'Email already exists') {
        res.status(409).json(error('EMAIL_EXISTS', err.message));
        return;
      }
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }

  /**
   * POST /api/auth/login
   * 로그인
   */
  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      // 입력 검증
      if (!email || !password) {
        res.status(400).json(error('VALIDATION_ERROR', 'Email and password are required'));
        return;
      }

      const result = await UserService.login(email, password);

      res.json(success(result, 'Login successful'));
    } catch (err: any) {
      if (err.message === 'Invalid email or password') {
        res.status(401).json(error('AUTH_FAILED', err.message));
        return;
      }
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }

  /**
   * POST /api/auth/logout
   * 로그아웃
   */
  async logout(_req: Request, res: Response): Promise<void> {
    // JWT는 stateless이므로 클라이언트에서 토큰 삭제
    res.json(success(null, 'Logout successful'));
  }
}

export default new AuthController();
