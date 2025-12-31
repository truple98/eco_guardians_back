# EcoGuardians Backend

EcoGuardians 프로젝트의 백엔드 API 서버입니다.

## 기술 스택

- **Runtime**: Node.js
- **Framework**: Express
- **Database**: PostgreSQL
- **Authentication**: JWT
- **Dependencies**: bcryptjs, cors, dotenv, pg, jsonwebtoken

## 시작하기

### 1. 환경 변수 설정

`.env.example` 파일을 `.env`로 복사하고 환경 변수를 설정합니다.

```bash
cp .env.example .env
```

### 2. 패키지 설치

```bash
npm install
```

### 3. 데이터베이스 설정

PostgreSQL 데이터베이스를 생성하고 마이그레이션을 실행합니다.

```bash
# PostgreSQL 접속
psql -U postgres

# 데이터베이스 생성
CREATE DATABASE ecoguardians;

# 마이그레이션 실행 (예정)
npm run migrate
```

### 4. 서버 실행

#### 개발 모드 (nodemon)
```bash
npm run dev
```

#### 프로덕션 모드
```bash
npm start
```

### 5. Health Check

서버가 정상적으로 실행되면 다음 URL로 확인할 수 있습니다:

```
http://localhost:3000/health
```

## 프로젝트 구조

```
backend/
├── src/
│   ├── config/           # 설정 파일 (DB, JWT 등)
│   ├── controllers/      # 컨트롤러 (라우트 핸들러)
│   ├── models/           # 데이터베이스 모델
│   ├── routes/           # API 라우트 정의
│   ├── services/         # 비즈니스 로직
│   ├── middlewares/      # 미들웨어 (인증, 에러 핸들러 등)
│   ├── utils/            # 유틸리티 함수
│   ├── validators/       # 입력 검증
│   ├── app.js            # Express 앱 설정
│   └── server.js         # 서버 시작
├── migrations/           # DB 마이그레이션 파일
├── tests/                # 테스트 파일
├── .env.example          # 환경변수 예시
├── .gitignore
├── package.json
└── README.md
```

## API 엔드포인트 (예정)

### 인증
- `POST /api/auth/signup` - 회원가입
- `POST /api/auth/login` - 로그인
- `POST /api/auth/logout` - 로그아웃

### 사용자
- `GET /api/users/:id` - 사용자 조회
- `PUT /api/users/:id` - 사용자 수정

### 활동
- `POST /api/activities` - 활동 기록 생성
- `GET /api/activities` - 내 활동 목록
- `GET /api/activities/stats` - 활동 통계

### 캐릭터
- `GET /api/characters` - 내 캐릭터 조회
- `PUT /api/characters` - 캐릭터 수정

## 환경 변수

| 변수명 | 설명 | 기본값 |
|--------|------|--------|
| NODE_ENV | 환경 (development/production) | development |
| PORT | 서버 포트 | 3000 |
| DB_HOST | 데이터베이스 호스트 | localhost |
| DB_PORT | 데이터베이스 포트 | 5432 |
| DB_NAME | 데이터베이스 이름 | ecoguardians |
| DB_USER | 데이터베이스 사용자 | postgres |
| DB_PASSWORD | 데이터베이스 비밀번호 | - |
| JWT_SECRET | JWT 비밀키 | - |
| JWT_EXPIRES_IN | JWT 만료 시간 | 7d |
| ALLOWED_ORIGINS | CORS 허용 오리진 | - |

## 개발 규칙

프로젝트의 코딩 컨벤션 및 작업 규칙은 루트 디렉토리의 `claude.md` 파일을 참고하세요.
