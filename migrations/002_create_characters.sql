-- 002_create_characters.sql
-- Characters 테이블 생성

CREATE TABLE IF NOT EXISTS characters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stage INTEGER DEFAULT 1 CHECK (stage BETWEEN 1 AND 3),
  cleanliness INTEGER DEFAULT 0 CHECK (cleanliness BETWEEN 0 AND 100),
  species_type VARCHAR(50) DEFAULT 'ocean_turtle',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id)
);

-- 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_characters_user_id ON characters(user_id);

-- 코멘트 추가
COMMENT ON TABLE characters IS '캐릭터 정보 테이블';
COMMENT ON COLUMN characters.id IS '캐릭터 고유 ID';
COMMENT ON COLUMN characters.user_id IS '사용자 ID (외래키)';
COMMENT ON COLUMN characters.stage IS '진화 단계 (1, 2, 3)';
COMMENT ON COLUMN characters.cleanliness IS '청결도 (0-100)';
COMMENT ON COLUMN characters.species_type IS '캐릭터 종류';
