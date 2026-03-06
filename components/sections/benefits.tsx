import productData from '@/content/products/trio-charge-station.json';

const icons = ['\u26A1', '\uD83D\uDD0C', '\uD83D\uDCF1'];

export function Benefits() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
          Why Trio Charge Station?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {productData.benefits.map((benefit, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">{icons[i]}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{benefit.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
