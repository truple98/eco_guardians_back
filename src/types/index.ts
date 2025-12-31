/**
 * types/index.ts
 *
 * EcoGuardians 프로젝트의 공통 타입 정의
 */

// ========== Database Models ==========
export interface User {
  id: string;
  email: string;
  password_hash: string;
  nickname: string;
  total_xp: number;
  level: number;
  created_at: Date;
  updated_at: Date;
}

export interface Character {
  id: string;
  user_id: string;
  stage: 1 | 2 | 3;
  cleanliness: number;
  species_type: string;
  created_at: Date;
  updated_at: Date;
}

export interface Activity {
  id: string;
  user_id: string;
  activity_type: 'pick' | 'throw';
  trash_type: 'plastic' | 'can' | 'cigarette' | 'paper' | 'glass';
  quantity: number;
  timestamp: Date;
  device_id: string;
  synced: boolean;
  created_at: Date;
}

export interface Achievement {
  id: string;
  user_id: string;
  achievement_code: string;
  unlocked_at: Date;
}

// ========== Request/Response DTOs ==========
export interface SignupRequest {
  email: string;
  password: string;
  nickname: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: Omit<User, 'password_hash'>;
  token: string;
}

export interface ActivityCreateRequest {
  activity_type: 'pick' | 'throw';
  trash_type: 'plastic' | 'can' | 'cigarette' | 'paper' | 'glass';
  quantity: number;
  timestamp: string;
  device_id: string;
}

export interface ActivityCreateData {
  userId: string;
  activityType: 'pick' | 'throw';
  trashType: 'plastic' | 'can' | 'cigarette' | 'paper' | 'glass';
  quantity: number;
  timestamp: string;
  deviceId: string;
}

export interface ActivityCreateResult {
  activity: Activity;
  xpGained: number;
  evolution: {
    evolved: boolean;
    newStage?: 1 | 2 | 3;
  };
}

export interface ActivityStats {
  totalCount: number;
  totalXP: number;
  trashByType: Record<string, number>;
}

// ========== API Response Wrapper ==========
export interface SuccessResponse<T = any> {
  success: true;
  data: T;
  message: string;
}

export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export type ApiResponse<T = any> = SuccessResponse<T> | ErrorResponse;

// ========== Pagination ==========
export interface PaginationOptions {
  limit?: number;
  offset?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
}

// ========== JWT Payload ==========
export interface JwtPayload {
  userId: string;
  email: string;
}

// ========== Express Extended Types ==========
import { Request } from 'express';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    userId: string;
    email: string;
  };
}

// ========== XP Configuration ==========
export interface XPConfig {
  PICK_BASE: number;
  THROW_BONUS: number;
  EVOLUTION_THRESHOLDS: {
    1: number;
    2: number;
    3: number;
  };
}
