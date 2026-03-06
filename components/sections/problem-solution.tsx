import productData from '@/content/products/trio-charge-station.json';

export function ProblemSolution() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
          Stop juggling chargers
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {productData.problems.map((item, i) => (
            <div key={i} className="grid grid-cols-2 rounded-xl overflow-hidden">
              <div className="bg-gray-100 p-6 flex items-start gap-3">
                <span className="text-red-500 font-bold text-lg flex-shrink-0">{'\u2717'}</span>
                <p className="text-gray-700 text-sm">{item.problem}</p>
              </div>
              <div className="bg-blue-50 p-6 flex items-start gap-3">
                <span className="text-green-600 font-bold text-lg flex-shrink-0">{'\u2713'}</span>
                <p className="text-gray-900 text-sm font-medium">{item.solution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
