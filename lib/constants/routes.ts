export const ROUTES = {
  home: "/",
  store: "/store",
  product: (slug: string) => `/store/products/${slug}`,
  checkout: "/checkout",
  checkoutSuccess: "/checkout/success",
  checkoutCancel: "/checkout/cancel",
  faq: "/store/faq",
  shipping: "/store/shipping",
  returns: "/store/returns",
  contact: "/store/contact",
} as const;

export const API_ROUTES = {
  checkout: "/api/checkout",
  orders: "/api/orders",
  stripeWebhook: "/api/stripe/webhook",
} as const;
