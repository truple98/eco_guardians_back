/**
 * user.controller.ts
 *
 * 사용자 관련 API 컨트롤러
 */

import { Response } from 'express';
import UserService from '../services/user.service';
import { success, error } from '../utils/response.util';
import { AuthRequest } from '../types';

class UserController {
  /**
   * GET /api/users/:id
   * 사용자 조회
   */
  async getUser(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const user = await UserService.getUserProfile(id);

      res.json(success(user));
    } catch (err: any) {
      if (err.message === 'User not found') {
        res.status(404).json(error('USER_NOT_FOUND', err.message));
        return;
      }
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }

  /**
   * GET /api/users/me
   * 내 정보 조회
   */
  async getMe(req: AuthRequest, res: Response): Promise<void> {
    try {
      const user = await UserService.getUserProfile(req.user!.userId);

      res.json(success(user));
    } catch (err: any) {
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }

  /**
   * PUT /api/users/:id
   * 사용자 정보 수정
   */
  async updateUser(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      // 본인만 수정 가능
      if (req.user!.userId !== id) {
        res.status(403).json(error('FORBIDDEN', 'You can only update your own profile'));
        return;
      }

      const updatedUser = await UserService.updateProfile(id, req.body);

      res.json(success(updatedUser, 'User updated successfully'));
    } catch (err: any) {
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }
}

export default new UserController();
