import { createClient } from '@supabase/supabase-js'
import { env } from '@/lib/utils/env'

/**
 * Supabase admin client using the service role key.
 * Bypasses row-level security. Use ONLY in trusted server-side contexts
 * (Route Handlers, webhook handlers, server-only DB helpers).
 * Never expose this client or its key to the browser.
 */
export function createAdminSupabaseClient() {
  return createClient(env.supabaseUrl(), env.supabaseServiceRoleKey(), {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}
