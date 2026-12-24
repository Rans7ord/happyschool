create table parents (
  id           uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null unique references auth.users(id) on delete cascade,
  created_at   timestamptz not null default now()
);

create table consent_records (
  id             uuid primary key default gen_random_uuid(),
  parent_id      uuid not null references parents(id) on delete cascade,
  policy_version text not null,
  granted_at     timestamptz not null default now(),
  withdrawn_at   timestamptz
);

create table children (
  id               uuid primary key default gen_random_uuid(),
  parent_id        uuid not null references parents(id) on delete cascade,
  nickname         text not null check (char_length(nickname) between 1 and 30),
  class_level      text not null check (class_level in ('kg1', 'kg2')),
  character_config jsonb not null default '{}',
  created_at       timestamptz not null default now(),
  archived_at      timestamptz
);

create table child_onboarding (
  child_id     uuid primary key references children(id) on delete cascade,
  stage        text not null default 'guardian_setup_complete'
               check (stage in ('guardian_setup_complete', 'companion_selected',
                 'character_customised', 'intro_complete', 'completed')),
  completed_at timestamptz,
  updated_at   timestamptz not null default now()
);

create index on consent_records (parent_id);
create index on children (parent_id);

alter table parents          enable row level security;
alter table consent_records  enable row level security;
alter table children         enable row level security;
alter table child_onboarding enable row level security;

revoke all on parents, consent_records, children, child_onboarding from anon, authenticated;
grant select, insert on parents, consent_records to authenticated;
grant select, insert on children, child_onboarding to authenticated;
grant update (nickname, class_level, character_config, archived_at) on children to authenticated;
grant update (stage, completed_at, updated_at) on child_onboarding to authenticated;

create policy parents_own on parents for all to authenticated
using (auth_user_id = (select auth.uid()))
with check (auth_user_id = (select auth.uid()));

create policy consent_own on consent_records for all to authenticated
using (parent_id in (select id from parents where auth_user_id = (select auth.uid())))
with check (parent_id in (select id from parents where auth_user_id = (select auth.uid())));

create policy children_read on children for select to authenticated
using (parent_id in (select id from parents where auth_user_id = (select auth.uid())));

-- A child profile needs an active consent record first.
create policy children_add on children for insert to authenticated
with check (
  parent_id in (select id from parents where auth_user_id = (select auth.uid()))
  and exists (select 1 from consent_records c
              where c.parent_id = children.parent_id and c.withdrawn_at is null)
);

create policy children_change on children for update to authenticated
using (parent_id in (select id from parents where auth_user_id = (select auth.uid())))
with check (parent_id in (select id from parents where auth_user_id = (select auth.uid())));

-- The subquery on children is itself limited to the parent's own rows.
create policy onboarding_own on child_onboarding for all to authenticated
using (child_id in (select id from children))
with check (child_id in (select id from children));
