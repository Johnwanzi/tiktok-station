import { Loading } from '@/components/ui/loading';

interface PaymentStatusProps {
  status: 'loading' | 'success' | 'error';
  message?: string;
}

export function PaymentStatus({ status, message }: PaymentStatusProps) {
  if (status === 'loading') {
    return (
      <div className="text-center py-12">
        <Loading className="mb-4" />
        <p className="text-gray-600">Processing your payment...</p>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-green-600 text-3xl">✓</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful</h2>
        <p className="text-gray-600">{message || 'Your order has been confirmed.'}</p>
      </div>
    );
  }

  return (
    <div className="text-center py-12">
      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="text-red-600 text-3xl">✕</span>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Failed</h2>
      <p className="text-gray-600">{message || 'Something went wrong. Please try again.'}</p>
    </div>
  );
}
