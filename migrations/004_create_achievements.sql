-- 004_create_achievements.sql
-- Achievements 테이블 생성

CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  achievement_code VARCHAR(50) NOT NULL,
  unlocked_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, achievement_code)
);

-- 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_achievements_user_id ON achievements(user_id);
CREATE INDEX IF NOT EXISTS idx_achievements_code ON achievements(achievement_code);

-- 코멘트 추가
COMMENT ON TABLE achievements IS '업적 테이블';
COMMENT ON COLUMN achievements.id IS '업적 고유 ID';
COMMENT ON COLUMN achievements.user_id IS '사용자 ID (외래키)';
COMMENT ON COLUMN achievements.achievement_code IS '업적 코드 (first_pick, trash_10, trash_100 등)';
COMMENT ON COLUMN achievements.unlocked_at IS '업적 해금 시각';
