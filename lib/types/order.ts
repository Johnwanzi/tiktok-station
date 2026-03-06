export type OrderStatus =
  | "pending"
  | "paid"
  | "fulfilling"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export interface OrderShippingAddress {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface OrderLineItem {
  product_id: string;
  variant_id: string;
  quantity: number;
  unit_price: number;
  name: string;
}

export interface Order {
  id: string;
  customer_id: string | null;
  stripe_session_id: string;
  stripe_payment_intent_id: string | null;
  status: OrderStatus;
  /** Total in cents */
  total: number;
  currency: string;
  items: OrderLineItem[];
  shipping_address: OrderShippingAddress | null;
  customer_email: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateOrderInput {
  customer_id?: string;
  stripe_session_id: string;
  stripe_payment_intent_id?: string;
  status: OrderStatus;
  total: number;
  currency: string;
  items: OrderLineItem[];
  shipping_address?: OrderShippingAddress;
  customer_email?: string;
}
