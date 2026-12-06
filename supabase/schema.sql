create table if not exists parties (
  code text primary key,
  type text not null check (type in ('movie','tv')),
  tmdb_id int not null,
  season int not null default 1,
  episode int not null default 1,
  server int not null default 0,
  is_playing boolean not null default true,
  position int not null default 0,
  host_id text not null,
  title text not null,
  poster_path text,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists party_messages (
  id bigserial primary key,
  code text not null references parties(code) on delete cascade,
  author text not null,
  body text not null,
  created_at timestamptz not null default now()
);

alter table parties enable row level security;
alter table party_messages enable row level security;

drop policy if exists "parties read" on parties;
drop policy if exists "parties insert" on parties;
drop policy if exists "parties update" on parties;
drop policy if exists "messages read" on party_messages;
drop policy if exists "messages insert" on party_messages;

create policy "parties read" on parties for select using (true);
create policy "parties insert" on parties for insert with check (true);
create policy "parties update" on parties for update using (true);
create policy "messages read" on party_messages for select using (true);
create policy "messages insert" on party_messages for insert with check (true);

do $$ begin
  alter publication supabase_realtime add table parties;
exception when duplicate_object then null; end $$;

do $$ begin
  alter publication supabase_realtime add table party_messages;
exception when duplicate_object then null; end $$;