import 'react-native-url-polyfill/auto';
import {createClient} from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// TODO: Replace with your Supabase credentials
// For production, use react-native-config or environment variables
const supabaseUrl = 'YOUR_SUPABASE_URL_HERE';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY_HERE';

// Create a mock client if credentials are not set (for testing)
let supabase;
if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === 'YOUR_SUPABASE_URL_HERE') {
  console.warn(
    'Supabase credentials not found. Using mock client for testing.',
  );
  // Create a minimal mock client to prevent errors
  supabase = {
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ 
        data: { 
          subscription: { 
            unsubscribe: () => {} 
          } 
        } 
      }),
      signInWithPassword: async () => ({ 
        data: null, 
        error: { message: 'Supabase not configured' } 
      }),
      signUp: async () => ({ 
        data: null, 
        error: { message: 'Supabase not configured' } 
      }),
      signOut: async () => ({ error: null }),
    },
  };
} else {
  supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
}

export { supabase };
