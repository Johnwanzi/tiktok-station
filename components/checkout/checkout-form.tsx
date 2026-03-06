'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface CheckoutFormProps {
  onSubmit: (email: string) => void;
  loading?: boolean;
}

export function CheckoutForm({ onSubmit, loading }: CheckoutFormProps) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); onSubmit(fd.get('email') as string); }}>
      <Input label="Email address" name="email" type="email" placeholder="you@example.com" required className="mb-4" />
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Processing...' : 'Proceed to Payment'}
      </Button>
    </form>
  );
}
