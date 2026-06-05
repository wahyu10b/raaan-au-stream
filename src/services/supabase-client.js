
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

export function createRaaanSupabaseClient(config) {
  if (!config?.supabaseUrl || !config?.supabaseAnonKey) {
    throw new Error("Supabase URL / anon key belum diset.");
  }
  return createClient(config.supabaseUrl, config.supabaseAnonKey, {
    auth: { persistSession: true, autoRefreshToken: true }
  });
}
