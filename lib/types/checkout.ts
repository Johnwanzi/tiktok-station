export interface CheckoutLineItem {
  product_id: string;
  variant_id: string;
  quantity: number;
  /** Unit price in cents */
  unit_price: number;
  name: string;
  image?: string;
}

export interface CheckoutInput {
  line_items: CheckoutLineItem[];
  customer_email?: string;
  success_url?: string;
  cancel_url?: string;
}

export interface CheckoutSessionResponse {
  url: string;
  session_id: string;
}
