// apps/web/app/api/job-posts/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

const ERROR_CODES = {
    VALIDATION_ERROR: 'VALIDATION_ERROR',
    UNAUTHORIZED: 'UNAUTHORIZED',
    FORBIDDEN: 'FORBIDDEN',
    NOT_FOUND: 'NOT_FOUND',
    SERVER_ERROR: 'SERVER_ERROR',
};

export async function GET(req: NextRequest) {
    // 1) URL에서 직접 id 추출: /api/job-posts/1 -> "1"
    const url = new URL(req.url);
    const segments = url.pathname.split('/').filter(Boolean);
    // ["api", "job-posts", "1"]
    const idStr = segments[segments.length - 1];

    const id = Number(idStr);

    if (!Number.isInteger(id) || id <= 0) {
        return NextResponse.json(
            {
                success: false,
                error: {
                    code: ERROR_CODES.VALIDATION_ERROR,
                    field: 'id',
                    message: 'Invalid job id.',
                },
            },
            { status: 400 },
        );
    }

    try {
        const client = await pool.connect();
        try {
            const query = `
        SELECT
          id,
          title,
          description,
          wage,
          location,
          status,
          employer_id AS "employerId",
          created_at AS "createdAt",
          updated_at AS "updatedAt"
        FROM job_posts
        WHERE id = $1
      `;
            const result = await client.query(query, [id]);

            if (result.rowCount === 0) {
                return NextResponse.json(
                    {
                        success: false,
                        error: {
                            code: ERROR_CODES.NOT_FOUND,
                            message: 'Job post not found.',
                        },
                    },
                    { status: 404 },
                );
            }

            return NextResponse.json({
                success: true,
                item: result.rows[0],
            });
        } finally {
            client.release();
        }
    } catch (error) {
        console.error('Database Error:', error);
        return NextResponse.json(
            {
                success: false,
                error: {
                    code: ERROR_CODES.SERVER_ERROR,
                    message: 'Internal Server Error',
                },
            },
            { status: 500 },
        );
    }
}
