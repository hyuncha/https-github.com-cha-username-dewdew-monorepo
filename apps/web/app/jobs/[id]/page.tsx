import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pool } from '@/lib/db';
import JobDescriptionViewer from './job-description-viewer';
type JobDetailPageProps = {
    params: Promise<{ id: string }>;
};
export default async function JobDetailPage({ params }: JobDetailPageProps) {
    const { id: idStr } = await params;
    const id = Number(idStr);
    if (!Number.isInteger(id) || id <= 0) {
        notFound();
    }
    const client = await pool.connect();
    let job: any;
    try {
        const query = `
      SELECT
        id,
        title,
        description,
        description_en AS "descriptionEn",
        description_es AS "descriptionEs",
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
            notFound();
        }
        job = result.rows[0];
    } finally {
        client.release();
    }
    const createdAtLabel = job.createdAt
        ? new Date(job.createdAt).toLocaleString('ko-KR', { timeZone: 'America/Los_Angeles' })
        : '';
    return (
        <main className="max-w-xl mx-auto p-4 space-y-4">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold">{job.title}</h1>
                <Link href="/jobs" className="text-sm text-blue-600 hover:underline">
                    ← 구인 목록으로
                </Link>
            </div>
            <div className="text-sm text-gray-600 space-y-1">
                {job.location && <div>📍 위치: {job.location}</div>}
                {job.wage && <div>💵 급여: {job.wage}</div>}
                <div>⚙ 상태: {job.status}</div>
                {createdAtLabel && <div>🕒 등록일: {createdAtLabel}</div>}
            </div>
            <JobDescriptionViewer
                description={job.description}
                descriptionEn={job.descriptionEn}
                descriptionEs={job.descriptionEs}
            />
        </main>
    );
}