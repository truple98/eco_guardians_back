/**
 * reset.js
 *
 * 데이터베이스 초기화 스크립트 (모든 테이블 삭제)
 * ⚠️  WARNING: 이 스크립트는 모든 데이터를 삭제합니다!
 */

const { db } = require('../src/config');

async function resetDatabase() {
  try {
    console.log('⚠️  WARNING: This will delete all data!');
    console.log('🗑️  Dropping all tables...\n');

    // 테이블 삭제 (역순)
    await db.query('DROP TABLE IF EXISTS achievements CASCADE');
    console.log('✅ Dropped: achievements');

    await db.query('DROP TABLE IF EXISTS activities CASCADE');
    console.log('✅ Dropped: activities');

    await db.query('DROP TABLE IF EXISTS characters CASCADE');
    console.log('✅ Dropped: characters');

    await db.query('DROP TABLE IF EXISTS users CASCADE');
    console.log('✅ Dropped: users');

    console.log('\n🎉 Database reset completed!');
    console.log('💡 Run "npm run migrate" to recreate tables');
  } catch (error) {
    console.error('❌ Reset failed:', error.message);
    process.exit(1);
  } finally {
    await db.end();
  }
}

resetDatabase();
