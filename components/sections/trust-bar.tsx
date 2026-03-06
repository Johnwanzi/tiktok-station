import productData from '@/content/products/trio-charge-station.json';

const trustItems = [
  {
    icon: '\u2605',
    label: `${productData.stats.rating}/5 Rating`,
    detail: `${productData.stats.review_count} reviews`,
  },
  {
    icon: '\uD83D\uDE9A',
    label: 'Free US Shipping',
    detail: 'On every order',
  },
  {
    icon: '\u21A9',
    label: '30-Day Returns',
    detail: 'No questions asked',
  },
  {
    icon: '\uD83D\uDD0C',
    label: 'USB-C Included',
    detail: 'Cable & adapter in box',
  },
];

export function TrustBar() {
  return (
    <section className="border-y border-gray-200 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex overflow-x-auto md:grid md:grid-cols-4 gap-4 md:gap-6">
          {trustItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 min-w-[200px] md:min-w-0 md:justify-center"
            >
              <span className="text-xl flex-shrink-0">{item.icon}</span>
              <div>
                <p className="font-medium text-gray-900 text-sm whitespace-nowrap">{item.label}</p>
                <p className="text-xs text-gray-500">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
