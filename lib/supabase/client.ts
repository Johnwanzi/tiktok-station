import { createClient } from '@supabase/supabase-js'
import { env } from '@/lib/utils/env'

/**
 * Browser-side Supabase client.
 * Safe to use in Client Components and browser-only code.
 * Uses the public anon key — row-level security must be enforced in Supabase.
 */
export function createBrowserSupabaseClient() {
  return createClient(env.supabaseUrl(), env.supabaseAnonKey())
}
