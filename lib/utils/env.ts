/**
 * Read a required environment variable. Throws at runtime if missing.
 */
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

/**
 * Read an optional environment variable. Returns undefined if missing.
 */
export function getEnv(name: string): string | undefined {
  return process.env[name];
}

export const env = {
  supabaseUrl: () => requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
  supabaseAnonKey: () => requireEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  supabaseServiceRoleKey: () => requireEnv("SUPABASE_SERVICE_ROLE_KEY"),
  stripeSecretKey: () => requireEnv("STRIPE_SECRET_KEY"),
  stripePublishableKey: () => requireEnv("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"),
  stripeWebhookSecret: () => requireEnv("STRIPE_WEBHOOK_SECRET"),
  siteUrl: () => requireEnv("NEXT_PUBLIC_SITE_URL"),
};
