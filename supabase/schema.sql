-- Run this in your Supabase SQL editor (Dashboard → SQL Editor → New query)

-- Days table
create table if not exists days (
  id            uuid    default gen_random_uuid() primary key,
  date          date    not null,
  user_id       uuid    references auth.users(id) on delete cascade not null,
  checked       jsonb   default '{}'::jsonb,
  notes         text    default '',
  tomorrow_plan text    default '',
  tier          text    default 'PENDING',
  xp_earned     integer default 0,
  created_at    timestamptz default now(),
  unique (date, user_id)
);

alter table days enable row level security;

create policy "Own days" on days
  for all using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Reviews table
create table if not exists reviews (
  id         uuid  default gen_random_uuid() primary key,
  week_start date  not null,
  user_id    uuid  references auth.users(id) on delete cascade not null,
  q1         text  default '',
  q2         text  default '',
  q3         text  default '',
  created_at timestamptz default now(),
  unique (week_start, user_id)
);

alter table reviews enable row level security;

create policy "Own reviews" on reviews
  for all using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Achievements table
create table if not exists achievements (
  id             uuid  default gen_random_uuid() primary key,
  user_id        uuid  references auth.users(id) on delete cascade not null,
  achievement_id text  not null,
  unlocked_at    timestamptz default now(),
  unique (user_id, achievement_id)
);

alter table achievements enable row level security;

create policy "Own achievements" on achievements
  for all using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
