import { MigrationInterface, QueryRunner } from 'typeorm';
import * as bcrypt from 'bcrypt';

export class SeedInitialData1760449887678 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const passwordHash = await bcrypt.hash('123456', 10);

    await queryRunner.query(`
      INSERT INTO users (username, email, password, created_at, updated_at)
      VALUES
        ('Alice', 'alice@example.com', '${passwordHash}', NOW(), NOW()),
        ('Bob', 'bob@example.com', '${passwordHash}', NOW(), NOW()),
        ('Charlie', 'charlie@example.com', '${passwordHash}', NOW(), NOW())
    `);

    await queryRunner.query(`
      INSERT INTO events (name, total_seats, created_at, updated_at)
      VALUES
        ('Concert A', 5, NOW(), NOW()),
        ('Concert B', 3, NOW(), NOW()),
        ('Concert C', 10, NOW(), NOW())
    `);

    await queryRunner.query(`
      INSERT INTO bookings (user_id, event_id, created_at, updated_at)
      VALUES
        ((SELECT id FROM users WHERE username='Alice'),
         (SELECT id FROM events WHERE name='Concert A'),
         NOW(), NOW()),
        ((SELECT id FROM users WHERE username='Bob'),
         (SELECT id FROM events WHERE name='Concert A'),
         NOW(), NOW()),
        ((SELECT id FROM users WHERE username='Charlie'),
         (SELECT id FROM events WHERE name='Concert B'),
         NOW(), NOW())
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM bookings`);
    await queryRunner.query(`DELETE FROM events`);
    await queryRunner.query(`DELETE FROM users`);
  }
}
