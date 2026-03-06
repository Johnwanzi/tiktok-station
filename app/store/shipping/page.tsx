import shippingData from '@/content/pages/shipping.json';

export const metadata = {
  title: 'Shipping Policy — TikTok Station',
};

export default function ShippingPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{shippingData.title}</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: {shippingData.last_updated}</p>
      <div className="space-y-8">
        {shippingData.sections.map((section) => (
          <div key={section.id}>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">{section.heading}</h2>
            {'body' in section && section.body && <p className="text-gray-600">{section.body}</p>}
            {'options' in section && section.options && (
              <div className="space-y-3">
                {section.options.map((opt) => (
                  <div key={opt.method} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{opt.method}</p>
                      <p className="text-sm text-gray-500">{opt.carrier} · {opt.estimate}</p>
                    </div>
                    <span className="font-semibold text-gray-900">{opt.cost}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
