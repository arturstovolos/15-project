import { createClient } from "@supabase/supabase-js";

// This file is used only by server components and server-side data functions.
// Keep the service-role key in .env.local; never prefix it with NEXT_PUBLIC_.
const supabaseUrl = process.env.SUPABASE_URL || "https://example.supabase.co";
const supabaseKey = process.env.SUPABASE_KEY || "placeholder-key";

export const isSupabaseConfigured = Boolean(
  process.env.SUPABASE_URL && process.env.SUPABASE_KEY
);

export const supabase = createClient(supabaseUrl, supabaseKey);
