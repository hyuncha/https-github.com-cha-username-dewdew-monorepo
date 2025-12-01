'use client';
import { useState } from 'react';
type Props = {
  description: string;
  descriptionEn?: string | null;
  descriptionEs?: string | null;
};
export default function JobDescriptionViewer({ description, descriptionEn, descriptionEs }: Props) {
  const [lang, setLang] = useState<'ko' | 'en' | 'es'>('ko');
  const currentText = (() => {
    if (lang === 'en' && descriptionEn) return descriptionEn;
    if (lang === 'es' && descriptionEs) return descriptionEs;
    return description;
  })();
  return (
    <section className="mt-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold">상세 설명</h2>
        <div className="flex space-x-2 text-sm">
          <button
            onClick={() => setLang('ko')}
            className={`px-2 py-1 rounded ${lang === 'ko' ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            한국어
          </button>
          {descriptionEn && (
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded ${lang === 'en' ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              English
            </button>
          )}
          {descriptionEs && (
            <button
              onClick={() => setLang('es')}
              className={`px-2 py-1 rounded ${lang === 'es' ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              Español
            </button>
          )}
        </div>
      </div>
      <div className="rounded border p-3 bg-white whitespace-pre-line text-sm leading-relaxed min-h-[100px]">
        {currentText}
      </div>
    </section>
  );
}
