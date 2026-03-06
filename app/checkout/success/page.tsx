import Link from 'next/link';

export const metadata = {
  title: 'Order Confirmed — TikTok Station',
};

export default async function CheckoutSuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;

  return (
    <main className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <span className="text-green-600 text-4xl">✓</span>
      </div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Thank you for your order!</h1>
      <p className="text-gray-600 mb-2">Your payment was successful and your order is being processed.</p>
      {session_id && (
        <p className="text-sm text-gray-500 mb-6">Session: {session_id.slice(0, 20)}...</p>
      )}
      <p className="text-gray-600 mb-8">You will receive a confirmation email shortly.</p>
      <Link href="/store" className="text-blue-600 hover:text-blue-700 font-medium">
        ← Continue shopping
      </Link>
    </main>
  );
}
