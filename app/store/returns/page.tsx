import returnsData from '@/content/pages/returns.json';

export const metadata = {
  title: 'Returns Policy — TikTok Station',
};

export default function ReturnsPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{returnsData.title}</h1>
      <p className="text-gray-600 mb-8">{returnsData.summary}</p>
      <div className="space-y-8">
        {returnsData.sections.map((section) => (
          <div key={section.id}>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">{section.heading}</h2>
            {'body' in section && section.body && <p className="text-gray-600">{section.body}</p>}
            {'steps' in section && section.steps && (
              <ol className="list-decimal list-inside space-y-2 text-gray-600">
                {section.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
