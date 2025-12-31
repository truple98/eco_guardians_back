-- 003_create_activities.sql
-- Activities 테이블 생성

CREATE TABLE IF NOT EXISTS activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  activity_type VARCHAR(20) NOT NULL CHECK (activity_type IN ('pick', 'throw')),
  trash_type VARCHAR(20) NOT NULL CHECK (trash_type IN ('plastic', 'can', 'cigarette', 'paper', 'glass')),
  quantity INTEGER DEFAULT 1 CHECK (quantity > 0),
  timestamp TIMESTAMP NOT NULL,
  device_id VARCHAR(255) NOT NULL,
  synced BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, timestamp, device_id)
);

-- 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_activities_user_id ON activities(user_id);
CREATE INDEX IF NOT EXISTS idx_activities_created_at ON activities(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activities_synced ON activities(synced) WHERE synced = FALSE;

-- 코멘트 추가
COMMENT ON TABLE activities IS '활동 기록 테이블';
COMMENT ON COLUMN activities.id IS '활동 고유 ID';
COMMENT ON COLUMN activities.user_id IS '사용자 ID (외래키)';
COMMENT ON COLUMN activities.activity_type IS '활동 유형 (pick: 줍기, throw: 버리기)';
COMMENT ON COLUMN activities.trash_type IS '쓰레기 종류';
COMMENT ON COLUMN activities.quantity IS '수량';
COMMENT ON COLUMN activities.timestamp IS '활동 발생 시각';
COMMENT ON COLUMN activities.device_id IS '기기 고유 ID';
COMMENT ON COLUMN activities.synced IS '동기화 완료 여부';
