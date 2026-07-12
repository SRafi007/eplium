import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

// Check for required environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Create a single supabase client for interacting with your database if credentials exist
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false, // Since we're not using authentication for contact form
      },
      global: {
        headers: {
          'x-application-name': 'nexiflowai-website',
        },
      },
    })
  : (null as any);

// Export types for convenience
export type { Database };
