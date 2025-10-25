import { createClient } from '@supabase/supabase-js';

// Cara yang benar untuk mengakses env vars di aplikasi VITE
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validasi untuk memastikan variabel tidak kosong
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Supabase URL and Anon Key must be defined in your .env.local file with the VITE_ prefix.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);