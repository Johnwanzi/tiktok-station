import { createAdminSupabaseClient } from '@/lib/supabase/admin';

export async function upsertCustomer(email: string, name?: string) {
  const supabase = createAdminSupabaseClient();

  const { data: existing } = await supabase
    .from('customers')
    .select('*')
    .eq('email', email)
    .single();

  if (existing) {
    return existing;
  }

  const { data, error } = await supabase
    .from('customers')
    .insert({ email, name: name || null })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to upsert customer: ${error.message}`);
  }

  return data;
}
