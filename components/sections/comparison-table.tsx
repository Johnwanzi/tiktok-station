import productData from '@/content/products/trio-charge-station.json';

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === 'boolean') {
    return value ? (
      <span className="text-green-600 font-bold">{'\u2713'}</span>
    ) : (
      <span className="text-gray-300">{'\u2717'}</span>
    );
  }
  return <span className="text-sm text-gray-700">{value}</span>;
}

export function ComparisonTable() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
          How we compare
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 pr-4 font-medium text-gray-500">Feature</th>
                <th className="py-3 px-4 font-semibold text-blue-600">Trio Station</th>
                <th className="py-3 px-4 font-medium text-gray-500">3 Separate Chargers</th>
                <th className="py-3 px-4 font-medium text-gray-500">Premium Competitor</th>
              </tr>
            </thead>
            <tbody>
              {productData.comparison.map((row, i) => (
                <tr key={i} className="border-b border-gray-100">
                  <td className="py-3 pr-4 text-gray-700">{row.feature}</td>
                  <td className="py-3 px-4 text-center font-medium">
                    <CellValue value={row.trio} />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <CellValue value={row.traditional} />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <CellValue value={row.competitor} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
