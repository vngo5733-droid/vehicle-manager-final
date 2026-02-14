import { createClient } from '@supabase/supabase-js';

// TODO: Replace with your actual Supabase project URL and Anon Key
const supabaseUrl = 'https://joisyckcmqccqmhqdlss.supabase.co';
const supabaseKey = 'sb_publishable_ccNN8M2Jqntw0wgV3GTvnQ_i-OtCp30';

export const supabase = createClient(supabaseUrl, supabaseKey);
