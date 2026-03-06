'use client';

import { useState } from 'react';
import Link from 'next/link';
import faqData from '@/content/pages/faq.json';

export function FaqPreview() {
  const [openId, setOpenId] = useState<string | null>(null);
  const previewItems = faqData.items.slice(0, 4);

  return (
    <section className="bg-white py-16">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {previewItems.map((item) => (
            <div key={item.id} className="border border-gray-200 rounded-lg">
              <button
                className="w-full flex items-center justify-between px-5 py-4 text-left"
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
              >
                <span className="font-medium text-gray-900">{item.question}</span>
                <span className="text-gray-400 ml-4">{openId === item.id ? '−' : '+'}</span>
              </button>
              {openId === item.id && (
                <div className="px-5 pb-4 text-gray-600 text-sm">{item.answer}</div>
              )}
            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link href="/store/faq" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View all FAQs →
          </Link>
        </div>
      </div>
    </section>
  );
}
