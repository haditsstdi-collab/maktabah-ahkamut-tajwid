/* Salin file ini menjadi www/config.js lalu isi dua nilai di bawah dari
   Supabase Dashboard > Project Settings > API.
   Hanya anon (publishable) key. JANGAN PERNAH memakai service_role key di sini.
   www/config.js sudah ada di .gitignore. Selama nilai masih placeholder,
   aplikasi tetap berjalan offline tanpa fitur akun. */
window.MAKTABAH_CONFIG = {
  SUPABASE_URL: 'SUPABASE_URL',
  SUPABASE_ANON_KEY: 'SUPABASE_ANON_KEY'
};
