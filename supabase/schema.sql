-- Maktabah Ahkamut Tajwid: skema sinkronisasi Supabase
-- Jalankan sekali di Supabase Dashboard > SQL Editor. Aman dijalankan ulang.

-- 1) Bait yang ditandai paham (mat_done_v2). Baris ada = paham; batal paham = baris dihapus.
create table if not exists public.maktabah_progress (
  user_id    uuid not null references auth.users (id) on delete cascade,
  matan_id   text not null check (matan_id in ('tuhfah','jazariyyah','mufid','salsabil')),
  bait_n     int  not null check (bait_n between 1 and 500),
  updated_at timestamptz not null default now(),
  primary key (user_id, matan_id, bait_n)
);

-- 2) Daftar bait pilihan per matan (mat_pick_<matan>).
create table if not exists public.maktabah_picks (
  user_id      uuid not null references auth.users (id) on delete cascade,
  matan_id     text not null check (matan_id in ('tuhfah','jazariyyah','mufid','salsabil')),
  bait_numbers int[] not null default '{}',
  updated_at   timestamptz not null default now(),
  primary key (user_id, matan_id)
);

-- 3) Hasil akhir kuis. client_id mencegah baris ganda saat aplikasi mengirim ulang dari antrean offline.
create table if not exists public.maktabah_quiz_results (
  id              bigint generated always as identity primary key,
  user_id         uuid not null references auth.users (id) on delete cascade,
  matan_id        text not null check (matan_id in ('tuhfah','jazariyyah','mufid','salsabil')),
  score           int  not null check (score >= 0),
  total_questions int  not null check (total_questions > 0 and score <= total_questions),
  client_id       uuid not null unique,
  created_at      timestamptz not null default now()
);
create index if not exists maktabah_quiz_results_user_idx on public.maktabah_quiz_results (user_id, created_at desc);

-- user_id otomatis diisi dari sesi login
alter table public.maktabah_progress     alter column user_id set default auth.uid();
alter table public.maktabah_picks        alter column user_id set default auth.uid();
alter table public.maktabah_quiz_results alter column user_id set default auth.uid();

-- Row Level Security: setiap pengguna hanya bisa membaca dan mengubah datanya sendiri
alter table public.maktabah_progress     enable row level security;
alter table public.maktabah_picks        enable row level security;
alter table public.maktabah_quiz_results enable row level security;

drop policy if exists "own rows" on public.maktabah_progress;
create policy "own rows" on public.maktabah_progress for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "own rows" on public.maktabah_picks;
create policy "own rows" on public.maktabah_picks for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "own rows" on public.maktabah_quiz_results;
create policy "own rows" on public.maktabah_quiz_results for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

revoke all on public.maktabah_progress, public.maktabah_picks, public.maktabah_quiz_results from anon;
grant select, insert, update, delete on public.maktabah_progress, public.maktabah_picks, public.maktabah_quiz_results to authenticated;

-- 4) Hapus akun: TIDAK boleh dipanggil aplikasi. Akunnya dipakai bersama portal MAHAS, jadi
--    menghapusnya ikut menghapus pendaftaran, nilai, dan E-Syahadah. Permintaan hapus akun diproses
--    admin. Izin untuk authenticated dicabut di produksi 26 Des 2026; jangan diberikan lagi.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not authenticated';
  end if;
  delete from auth.users where id = uid;
end;
$$;
revoke all on function public.delete_my_account() from public, anon, authenticated;
