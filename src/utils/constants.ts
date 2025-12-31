/**
 * constants.ts
 *
 * 애플리케이션 전역 상수 정의
 */

// 활동 유형
export const ACTIVITY_TYPES = {
  PICK: 'pick' as const,
  THROW: 'throw' as const,
};

export type ActivityType = typeof ACTIVITY_TYPES[keyof typeof ACTIVITY_TYPES];

// 쓰레기 종류
export const TRASH_TYPES = {
  PLASTIC: 'plastic' as const,
  CAN: 'can' as const,
  CIGARETTE: 'cigarette' as const,
  PAPER: 'paper' as const,
  GLASS: 'glass' as const,
};

export type TrashType = typeof TRASH_TYPES[keyof typeof TRASH_TYPES];

// 캐릭터 종류
export const SPECIES_TYPES = {
  OCEAN_TURTLE: 'ocean_turtle' as const,
};

export type SpeciesType = typeof SPECIES_TYPES[keyof typeof SPECIES_TYPES];

// 진화 단계
export const EVOLUTION_STAGES = {
  STAGE_1: 1 as const,
  STAGE_2: 2 as const,
  STAGE_3: 3 as const,
};

export type EvolutionStage = typeof EVOLUTION_STAGES[keyof typeof EVOLUTION_STAGES];

// XP 설정
export const XP_CONFIG = {
  PICK_BASE: 10,
  THROW_BONUS: 20,
  EVOLUTION_THRESHOLDS: {
    1: 0,
    2: 100,
    3: 500,
  },
} as const;

// 업적 코드
export const ACHIEVEMENT_CODES = {
  FIRST_PICK: 'first_pick' as const,
  TRASH_10: 'trash_10' as const,
  TRASH_100: 'trash_100' as const,
  TRASH_1000: 'trash_1000' as const,
  EVOLUTION_2: 'evolution_2' as const,
  EVOLUTION_3: 'evolution_3' as const,
};

export type AchievementCode = typeof ACHIEVEMENT_CODES[keyof typeof ACHIEVEMENT_CODES];
