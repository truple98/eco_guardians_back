/**
 * seed.js
 *
 * 개발용 시드 데이터 생성 스크립트
 */

const bcrypt = require('bcryptjs');
const { db } = require('../src/config');

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...\n');

    // 테스트 사용자 생성
    const passwordHash = await bcrypt.hash('password123', 10);

    const userResult = await db.query(`
      INSERT INTO users (email, password_hash, nickname, total_xp, level)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (email) DO NOTHING
      RETURNING id
    `, ['test@example.com', passwordHash, 'TestUser', 150, 1]);

    if (userResult.rows.length > 0) {
      const userId = userResult.rows[0].id;
      console.log(`✅ Created test user: test@example.com (password: password123)`);
      console.log(`   User ID: ${userId}\n`);

      // 테스트 캐릭터 생성
      await db.query(`
        INSERT INTO characters (user_id, stage, cleanliness, species_type)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (user_id) DO NOTHING
      `, [userId, 2, 50, 'ocean_turtle']);
      console.log(`✅ Created character for test user\n`);

      // 테스트 활동 데이터 생성
      const activities = [
        { type: 'pick', trash: 'plastic', quantity: 5 },
        { type: 'throw', trash: 'plastic', quantity: 1 },
        { type: 'pick', trash: 'can', quantity: 3 },
        { type: 'throw', trash: 'can', quantity: 1 },
      ];

      for (const activity of activities) {
        await db.query(`
          INSERT INTO activities (user_id, activity_type, trash_type, quantity, timestamp, device_id, synced)
          VALUES ($1, $2, $3, $4, NOW(), $5, $6)
        `, [userId, activity.type, activity.trash, activity.quantity, 'test-device-001', true]);
      }
      console.log(`✅ Created ${activities.length} test activities\n`);

      // 테스트 업적 생성
      await db.query(`
        INSERT INTO achievements (user_id, achievement_code)
        VALUES ($1, $2)
        ON CONFLICT (user_id, achievement_code) DO NOTHING
      `, [userId, 'first_pick']);
      console.log(`✅ Created test achievement\n`);
    } else {
      console.log('⚠️  Test user already exists\n');
    }

    console.log('🎉 Database seeding completed!');
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  } finally {
    await db.end();
  }
}

seedDatabase();
