'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    login_id: '',
    password: '',
    nickname: '',
    email: '',
    phone: '',
  });
  const [error, setError] = useState<{ field?: string; message: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || { message: 'Registration failed' });
        setLoading(false);
        return;
      }
      alert('회원가입 성공! 로그인해주세요.');
      router.push('/auth/login');
    } catch (err) {
      setError({ message: 'Network error' });
      setLoading(false);
    }
  };
  return (
    <main className="max-w-md mx-auto p-4 mt-12">
      <h1 className="text-2xl font-bold mb-6 text-center">회원가입</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        {error && !error.field && (
          <div className="p-3 bg-red-100 text-red-700 rounded text-sm">
            {error.message}
          </div>
        )}
        <div>
          <label htmlFor="login_id" className="block text-sm font-medium mb-1">
            ID <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="login_id"
            value={formData.login_id}
            onChange={(e) => setFormData({ ...formData, login_id: e.target.value })}
            className={`w-full p-2 border rounded ${error?.field === 'login_id' ? 'border-red-500' : ''}`}
            required
          />
          {error?.field === 'login_id' && (
            <p className="text-red-500 text-sm mt-1">{error.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            비밀번호 <span className="text-red-500">*</span>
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
        <div>
          <label htmlFor="nickname" className="block text-sm font-medium mb-1">
            닉네임 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nickname"
            value={formData.nickname}
            onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
            className={`w-full p-2 border rounded ${error?.field === 'nickname' ? 'border-red-500' : ''}`}
            required
          />
          {error?.field === 'nickname' && (
            <p className="text-red-500 text-sm mt-1">{error.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            이메일 <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={`w-full p-2 border rounded ${error?.field === 'email' ? 'border-red-500' : ''}`}
            required
          />
          {error?.field === 'email' && (
            <p className="text-red-500 text-sm mt-1">{error.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium mb-1">
            전화번호 (선택)
          </label>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? '가입 중...' : '회원가입'}
        </button>
        <p className="text-center text-sm mt-4">
          이미 계정이 있으신가요?{' '}
          <Link href="/auth/login" className="text-blue-600 hover:underline">
            로그인
          </Link>
        </p>
      </form>
    </main>
  );
}
