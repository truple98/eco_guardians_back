# 데이터베이스 설정 가이드

EcoGuardians 백엔드의 PostgreSQL 데이터베이스 설정 가이드입니다.

## 📋 목차

1. [PostgreSQL 설치](#postgresql-설치)
2. [데이터베이스 생성](#데이터베이스-생성)
3. [마이그레이션 실행](#마이그레이션-실행)
4. [시드 데이터 생성](#시드-데이터-생성)
5. [유용한 명령어](#유용한-명령어)

---

## 🔧 PostgreSQL 설치

### Windows
1. [PostgreSQL 공식 사이트](https://www.postgresql.org/download/windows/)에서 설치 프로그램 다운로드
2. 설치 중 비밀번호 설정 (기억할 것!)
3. 포트는 기본값(5432) 유지

### macOS
```bash
# Homebrew 사용
brew install postgresql@15
brew services start postgresql@15
```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

---

## 🗄️ 데이터베이스 생성

### 1. PostgreSQL 접속
```bash
# Windows
psql -U postgres

# macOS/Linux
sudo -u postgres psql
```

### 2. 데이터베이스 생성
```sql
CREATE DATABASE ecoguardians;
```

### 3. 사용자 생성 (선택사항)
```sql
-- 전용 사용자 생성
CREATE USER ecoguardians_user WITH PASSWORD 'your_secure_password';

-- 권한 부여
GRANT ALL PRIVILEGES ON DATABASE ecoguardians TO ecoguardians_user;

-- 연결 및 테이블 권한
\c ecoguardians
GRANT ALL ON SCHEMA public TO ecoguardians_user;
```

### 4. 환경 변수 설정
`.env` 파일을 생성하고 데이터베이스 정보를 입력합니다:

```bash
# .env.example을 복사
cp .env.example .env

# .env 파일 수정
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecoguardians
DB_USER=postgres              # 또는 ecoguardians_user
DB_PASSWORD=your_password     # PostgreSQL 비밀번호
```

---

## 🚀 마이그레이션 실행

### 테이블 생성
```bash
npm run migrate
```

이 명령어는 다음 테이블들을 생성합니다:
- ✅ `users` - 사용자 정보
- ✅ `characters` - 캐릭터 정보
- ✅ `activities` - 활동 기록
- ✅ `achievements` - 업적

### 마이그레이션 파일 구조
```
migrations/
├── 001_create_users.sql
├── 002_create_characters.sql
├── 003_create_activities.sql
└── 004_create_achievements.sql
```

---

## 🌱 시드 데이터 생성

개발용 테스트 데이터를 생성합니다:

```bash
npm run seed
```

생성되는 데이터:
- 테스트 계정: `test@example.com` / `password123`
- 캐릭터 1개 (2단계, 청결도 50)
- 활동 기록 4개
- 업적 1개

---

## 🛠️ 유용한 명령어

### 데이터베이스 초기 설정 (마이그레이션 + 시드)
```bash
npm run db:setup
```

### 데이터베이스 초기화 (모든 테이블 삭제)
⚠️ **주의**: 모든 데이터가 삭제됩니다!
```bash
npm run db:reset
```

### 완전 재설정 (초기화 + 마이그레이션 + 시드)
```bash
npm run db:reset && npm run db:setup
```

---

## 🗂️ 데이터베이스 스키마

### Users 테이블
```sql
Column         | Type         | Description
---------------|--------------|------------------
id             | UUID         | 사용자 고유 ID (PK)
email          | VARCHAR(255) | 이메일 (UNIQUE)
password_hash  | VARCHAR(255) | 비밀번호 해시
nickname       | VARCHAR(50)  | 닉네임
total_xp       | INTEGER      | 총 경험치
level          | INTEGER      | 레벨
created_at     | TIMESTAMP    | 생성일시
updated_at     | TIMESTAMP    | 수정일시
```

### Characters 테이블
```sql
Column         | Type         | Description
---------------|--------------|------------------
id             | UUID         | 캐릭터 고유 ID (PK)
user_id        | UUID         | 사용자 ID (FK)
stage          | INTEGER      | 진화 단계 (1-3)
cleanliness    | INTEGER      | 청결도 (0-100)
species_type   | VARCHAR(50)  | 캐릭터 종류
created_at     | TIMESTAMP    | 생성일시
updated_at     | TIMESTAMP    | 수정일시
```

### Activities 테이블
```sql
Column         | Type         | Description
---------------|--------------|------------------
id             | UUID         | 활동 고유 ID (PK)
user_id        | UUID         | 사용자 ID (FK)
activity_type  | VARCHAR(20)  | 활동 유형 (pick/throw)
trash_type     | VARCHAR(20)  | 쓰레기 종류
quantity       | INTEGER      | 수량
timestamp      | TIMESTAMP    | 활동 발생 시각
device_id      | VARCHAR(255) | 기기 고유 ID
synced         | BOOLEAN      | 동기화 여부
created_at     | TIMESTAMP    | 생성일시
```

### Achievements 테이블
```sql
Column           | Type        | Description
-----------------|-------------|------------------
id               | UUID        | 업적 고유 ID (PK)
user_id          | UUID        | 사용자 ID (FK)
achievement_code | VARCHAR(50) | 업적 코드
unlocked_at      | TIMESTAMP   | 해금 시각
```

---

## 🔍 데이터베이스 확인

### psql로 직접 확인
```bash
# 데이터베이스 접속
psql -U postgres -d ecoguardians

# 테이블 목록 확인
\dt

# 특정 테이블 구조 확인
\d users

# 데이터 조회
SELECT * FROM users;
SELECT * FROM characters;
SELECT * FROM activities;
SELECT * FROM achievements;

# 종료
\q
```

### SQL 쿼리 예시

```sql
-- 사용자 정보와 캐릭터 정보 조인
SELECT u.email, u.nickname, c.stage, c.cleanliness
FROM users u
LEFT JOIN characters c ON u.id = c.user_id;

-- 사용자별 활동 통계
SELECT
  u.nickname,
  COUNT(a.id) as total_activities,
  SUM(a.quantity) as total_trash
FROM users u
LEFT JOIN activities a ON u.id = a.user_id
GROUP BY u.id, u.nickname;

-- 동기화되지 않은 활동 조회
SELECT * FROM activities WHERE synced = FALSE;

-- 사용자별 업적 수
SELECT
  u.nickname,
  COUNT(ach.id) as achievement_count
FROM users u
LEFT JOIN achievements ach ON u.id = ach.user_id
GROUP BY u.id, u.nickname;
```

---

## 🐛 문제 해결

### 연결 실패 (connection refused)
```bash
# PostgreSQL 서비스가 실행 중인지 확인
# Windows
services.msc에서 "postgresql" 검색

# macOS
brew services list

# Linux
sudo systemctl status postgresql
```

### 권한 오류
```sql
-- PostgreSQL에 접속하여 권한 재부여
GRANT ALL PRIVILEGES ON DATABASE ecoguardians TO postgres;
```

### 포트 충돌
`.env` 파일에서 `DB_PORT`를 변경하거나, PostgreSQL 설정 변경

### UUID 함수 오류
PostgreSQL 13 이상에서는 `gen_random_uuid()`가 기본 제공됩니다.
이전 버전에서는:
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- 그리고 gen_random_uuid() 대신 uuid_generate_v4() 사용
```

---

## 📚 참고 자료

- [PostgreSQL 공식 문서](https://www.postgresql.org/docs/)
- [node-postgres 문서](https://node-postgres.com/)
- 프로젝트 루트의 `claude.md` - 코딩 컨벤션
- `README.md` - 프로젝트 전체 가이드
