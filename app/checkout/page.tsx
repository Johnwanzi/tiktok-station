import Link from 'next/link';
import { Loading } from '@/components/ui/loading';

export const metadata = {
  title: 'Checkout — TikTok Station',
};

export default function CheckoutPage() {
  return (
    <main className="max-w-lg mx-auto px-4 py-16 text-center">
      <Loading className="mb-6" />
      <h1 className="text-xl font-semibold text-gray-900 mb-2">Redirecting to payment...</h1>
      <p className="text-gray-600 mb-6">You will be redirected to Stripe to complete your purchase.</p>
      <Link href="/store" className="text-blue-600 hover:text-blue-700 text-sm">
        ← Back to store
      </Link>
    </main>
  );
}
