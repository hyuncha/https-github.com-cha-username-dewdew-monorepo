// apps/web/app/api/health/route.ts
import { NextResponse } from 'next/server';
import { testDbConnection } from '@/lib/db'; // ✅ named import

export async function GET() {
  try {
    await testDbConnection();

    return NextResponse.json({
      status: 'ok',
      message: 'DB connection successful',
    });
  } catch (error) {
    console.error('Health check DB error:', error);
    return NextResponse.json(
      {
        status: 'error',
        message: 'DB connection failed',
      },
      { status: 500 },
    );
  }
}
