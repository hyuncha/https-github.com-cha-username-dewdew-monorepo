'use client';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ login_id: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await signIn('credentials', {
      redirect: false,
      login_id: formData.login_id,
      password: formData.password,
    });
    setLoading(false);
    if (result?.error) {
      setError('로그인 실패. ID와 비밀번호를 확인하세요.');
    } else {
      router.push('/jobs');
      router.refresh();
    }
  };
  return (
    <main className="max-w-md mx-auto p-4 mt-12">
      <h1 className="text-2xl font-bold mb-6 text-center">로그인</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        {error && (
          <div className="p-3 bg-red-100 text-red-700 rounded text-sm">
            {error}
          </div>
        )}
        <div>
          <label htmlFor="login_id" className="block text-sm font-medium mb-1">
            ID
          </label>
          <input
            type="text"
            id="login_id"
            value={formData.login_id}
            onChange={(e) => setFormData({ ...formData, login_id: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            비밀번호
          </label>
          <input
            type="password"
            id="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? '로그인 중...' : '로그인'}
        </button>
        <p className="text-center text-sm mt-4">
          계정이 없으신가요?{' '}
          <Link href="/auth/register" className="text-blue-600 hover:underline">
            회원가입
          </Link>
        </p>
      </form>
    </main>
  );
}
