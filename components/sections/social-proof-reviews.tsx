import productData from '@/content/products/trio-charge-station.json';

function Stars({ count }: { count: number }) {
  return (
    <span className="text-yellow-400 text-sm tracking-wider">
      {'\u2605'.repeat(count)}{'\u2606'.repeat(5 - count)}
    </span>
  );
}

export function SocialProofReviews() {
  const { reviews, stats } = productData;

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Stars count={5} />
            <span className="text-sm font-medium text-gray-900">{stats.rating}/5</span>
          </div>
          <p className="text-sm text-gray-600">
            Based on {stats.review_count} verified reviews
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((review) => (
            <div key={review.id} className="border border-gray-200 rounded-xl p-6">
              <Stars count={review.rating} />
              <p className="text-gray-700 text-sm mt-3 mb-4 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-xs font-bold">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{review.name}</p>
                  {review.verified && (
                    <p className="text-xs text-green-600">Verified Buyer</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
