const SUPABASE_URL = 'https://depuhwmlkjyjbsnfidyr.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_ghWSi0UJBr9DoEgvA6Pe2Q_pXunji1I';

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
