-- Bu skriptni Supabase loyihangizda ishga tushiring:
-- Supabase dashboard -> SQL Editor -> New query -> shu kodni joylashtiring -> Run

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  content text not null,
  created_at timestamptz not null default now()
);

-- Real-time yangilanishlar uchun yoqamiz
alter publication supabase_realtime add table public.messages;

-- Row Level Security yoqiladi: bu jadvalga faqat aniq ruxsat etilgan
-- amallar orqali kirish mumkin bo'ladi (default holatda hech kim hech narsa qila olmaydi)
alter table public.messages enable row level security;

-- "anon" kaliti orqali o'qish mumkin (faqat sizning sayt havolangizni
-- bilganlar bu kalitdan foydalanadi)
create policy "messages_select_anon"
  on public.messages
  for select
  to anon
  using (true);

-- "anon" kaliti orqali yangi xabar qo'shish mumkin
create policy "messages_insert_anon"
  on public.messages
  for insert
  to anon
  with check (true);

-- Eslatma: o'chirish va yangilash uchun siyosat qo'shilmagan, ya'ni
-- hech kim (shu jumladan ilova orqali ham) xabarlarni o'chira yoki
-- tahrirlay olmaydi. Agar kerak bo'lsa, alohida siyosat qo'shing.
