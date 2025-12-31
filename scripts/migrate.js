/**
 * migrate.js
 *
 * 데이터베이스 마이그레이션 실행 스크립트
 */

const fs = require('fs');
const path = require('path');
const { db } = require('../src/config');

const migrationsDir = path.join(__dirname, '../migrations');

async function runMigrations() {
  try {
    console.log('🚀 Starting database migrations...\n');

    // 마이그레이션 파일 목록 가져오기
    const files = fs.readdirSync(migrationsDir)
      .filter(file => file.endsWith('.sql'))
      .sort();

    if (files.length === 0) {
      console.log('⚠️  No migration files found');
      return;
    }

    // 각 마이그레이션 파일 실행
    for (const file of files) {
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');

      console.log(`📝 Running migration: ${file}`);
      await db.query(sql);
      console.log(`✅ Completed: ${file}\n`);
    }

    console.log('🎉 All migrations completed successfully!');
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    process.exit(1);
  } finally {
    await db.end();
  }
}

runMigrations();
