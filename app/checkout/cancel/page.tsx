import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Payment Cancelled — TikTok Station',
};

export default function CheckoutCancelPage() {
  return (
    <main className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <span className="text-gray-400 text-4xl">✕</span>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Cancelled</h1>
      <p className="text-gray-600 mb-8">
        Your payment was not completed. No charge has been made to your account.
      </p>
      <Link href="/store">
        <Button>Return to Store</Button>
      </Link>
    </main>
  );
}
