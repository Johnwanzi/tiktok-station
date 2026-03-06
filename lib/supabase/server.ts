import { createClient } from '@supabase/supabase-js'
import { env } from '@/lib/utils/env'

/**
 * Server-side Supabase client using the anon key.
 * Suitable for Server Components and Route Handlers that respect RLS.
 * For admin operations that bypass RLS, use the admin client instead.
 */
export function createServerSupabaseClient() {
  return createClient(env.supabaseUrl(), env.supabaseAnonKey(), {
    auth: {
      // Disable auto-refresh and session persistence on the server
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}
