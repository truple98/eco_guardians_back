/**
 * activity.controller.ts
 *
 * 활동 관련 API 컨트롤러
 */

import { Response } from 'express';
import ActivityService from '../services/activity.service';
import { success, error } from '../utils/response.util';
import { AuthRequest } from '../types';

class ActivityController {
  /**
   * POST /api/activities
   * 새 활동 생성
   */
  async create(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { activityType, trashType, quantity, timestamp, deviceId } = req.body;

      // 입력 검증
      if (!activityType || !trashType || !timestamp || !deviceId) {
        res.status(400).json(error('VALIDATION_ERROR', 'Required fields are missing'));
        return;
      }

      const result = await ActivityService.create({
        userId: req.user!.userId,
        activityType,
        trashType,
        quantity: quantity || 1,
        timestamp,
        deviceId,
      });

      res.status(201).json(success(result, 'Activity created'));
    } catch (err: any) {
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }

  /**
   * GET /api/activities
   * 내 활동 목록 조회
   */
  async getMyActivities(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { limit, offset } = req.query;

      const result = await ActivityService.findByUserId(req.user!.userId, {
        limit: parseInt(limit as string) || 20,
        offset: parseInt(offset as string) || 0,
      });

      res.json({
        success: true,
        data: result.rows,
        pagination: {
          total: result.total,
          limit: parseInt(limit as string) || 20,
          offset: parseInt(offset as string) || 0,
          hasMore: (parseInt(offset as string) || 0) + (parseInt(limit as string) || 20) < result.total,
        },
      });
    } catch (err: any) {
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }

  /**
   * GET /api/activities/stats
   * 내 활동 통계 조회
   */
  async getMyStats(req: AuthRequest, res: Response): Promise<void> {
    try {
      const stats = await ActivityService.getStats(req.user!.userId);

      res.json(success(stats));
    } catch (err: any) {
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }

  /**
   * GET /api/activities/:id
   * 특정 활동 조회
   */
  async getById(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const activity = await ActivityService.findById(id);

      // 본인의 활동만 조회 가능
      if (activity.user_id !== req.user!.userId) {
        res.status(403).json(error('FORBIDDEN', 'You can only view your own activities'));
        return;
      }

      res.json(success(activity));
    } catch (err: any) {
      if (err.message === 'Activity not found') {
        res.status(404).json(error('ACTIVITY_NOT_FOUND', err.message));
        return;
      }
      res.status(500).json(error('INTERNAL_ERROR', err.message));
    }
  }
}

export default new ActivityController();
