import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

// Check for required environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Please check your .env.local file.'
  );
}

// Create a single supabase client for interacting with your database
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // Since we're not using authentication for contact form
  },
  global: {
    headers: {
      'x-application-name': 'nexiflowai-website',
    },
  },
});

// Export types for convenience
export type { Database };
