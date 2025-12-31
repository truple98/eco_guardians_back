/**
 * server.ts
 *
 * 서버 시작 파일
 */

import app from './app';
import { db } from './config';

const PORT = process.env.PORT || 3000;

// 데이터베이스 연결 테스트
db.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
    process.exit(1);
  }
  console.log('✅ Database connected at:', res.rows[0].now);
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/health`);
});
