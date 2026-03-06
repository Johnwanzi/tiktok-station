'use client';

import { useState } from 'react';
import faqData from '@/content/pages/faq.json';

export default function FaqPage() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{faqData.title}</h1>
      <p className="text-gray-600 mb-8">{faqData.intro}</p>
      <div className="space-y-3">
        {faqData.items.map((item) => (
          <div key={item.id} className="border border-gray-200 rounded-lg">
            <button
              className="w-full flex items-center justify-between px-5 py-4 text-left"
              onClick={() => setOpenId(openId === item.id ? null : item.id)}
            >
              <span className="font-medium text-gray-900">{item.question}</span>
              <span className="text-gray-400 ml-4">{openId === item.id ? '−' : '+'}</span>
            </button>
            {openId === item.id && (
              <div className="px-5 pb-4 text-gray-600">{item.answer}</div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
