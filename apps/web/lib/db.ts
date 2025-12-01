// apps/web/lib/db.ts
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not set in environment');
}

// ✅ Pool 인스턴스를 외부에서 쓸 수 있게 export
export const pool = new Pool({
  connectionString,
});

// ✅ 건강 체크용 함수 (기존 /api/health 에서 사용)
export async function testDbConnection() {
  const client = await pool.connect();
  try {
    await client.query('SELECT 1');
    return true;
  } finally {
    client.release();
  }
}
