import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

// For frontend-like actions (sign in, get user, etc.)
export const supabase = createClient(
    process.env.SUPABASE_URL || '',
    process.env.SUPABASE_ANON_KEY || ''
);

// For admin-only actions like creating users
export const supabaseAdmin = createClient(
    process.env.SUPABASE_URL || '',
    process.env.SUPABASE_SERVICE_ROLE_KEY || ''
);
