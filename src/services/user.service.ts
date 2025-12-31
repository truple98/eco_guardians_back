/**
 * user.service.ts
 *
 * 사용자 비즈니스 로직
 */

import { UserModel, CharacterModel } from '../models';
import { hashPassword, comparePassword } from '../utils/hash.util';
import { generateToken } from '../utils/jwt.util';
import { User, AuthResponse } from '../types';

class UserService {
  /**
   * 회원가입
   */
  async signup(email: string, password: string, nickname: string): Promise<AuthResponse> {
    // 이메일 중복 체크
    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) {
      throw new Error('Email already exists');
    }

    // 비밀번호 해싱
    const passwordHash = await hashPassword(password);

    // 사용자 생성
    const user = await UserModel.create(email, passwordHash, nickname);

    // 기본 캐릭터 생성
    await CharacterModel.create(user.id);

    // JWT 토큰 생성
    const token = generateToken({ userId: user.id, email: user.email });

    // password_hash 제거
    const { password_hash, ...userWithoutPassword } = user;

    return { user: userWithoutPassword as Omit<User, 'password_hash'>, token };
  }

  /**
   * 로그인
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    // 사용자 찾기
    const user = await UserModel.findByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // 비밀번호 확인
    const isValidPassword = await comparePassword(password, user.password_hash);
    if (!isValidPassword) {
      throw new Error('Invalid email or password');
    }

    // JWT 토큰 생성
    const token = generateToken({ userId: user.id, email: user.email });

    // 비밀번호 해시 제거
    const { password_hash, ...userWithoutPassword } = user;

    return { user: userWithoutPassword as Omit<User, 'password_hash'>, token };
  }

  /**
   * 사용자 정보 조회
   */
  async getUserProfile(userId: string): Promise<Omit<User, 'password_hash'>> {
    const user = await UserModel.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  /**
   * 사용자 정보 수정
   */
  async updateProfile(userId: string, updates: Partial<Pick<User, 'nickname'>>): Promise<User> {
    // 허용된 필드만 업데이트
    const allowedFields = ['nickname'];
    const filteredUpdates: Partial<Pick<User, 'nickname'>> = {};

    Object.keys(updates).forEach(key => {
      if (allowedFields.includes(key)) {
        filteredUpdates[key as 'nickname'] = updates[key as 'nickname'];
      }
    });

    return await UserModel.update(userId, filteredUpdates);
  }
}

export default new UserService();
