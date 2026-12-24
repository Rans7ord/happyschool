create table attempts (
  id           uuid primary key default gen_random_uuid(),
  child_id     uuid not null references children(id) on delete cascade,
  activity     text not null,
  version      int not null,
  started_at   timestamptz not null default now(),
  completed_at timestamptz
);

create table answer_events (
  id             uuid primary key default gen_random_uuid(),
  attempt_id     uuid not null references attempts(id) on delete cascade,
  question_index int not null check (question_index >= 0),
  response       int not null,
  is_correct     boolean not null,
  created_at     timestamptz not null default now()
);

create index on attempts (child_id);
create index on answer_events (attempt_id);

alter table attempts      enable row level security;
alter table answer_events enable row level security;

revoke all on attempts, answer_events from anon, authenticated;
grant select, insert on attempts, answer_events to authenticated;
grant update (completed_at) on attempts to authenticated;

-- The subqueries are limited to rows the parent is already allowed to see.
create policy attempts_own on attempts for all to authenticated
using (child_id in (select id from children))
with check (child_id in (select id from children));

create policy answers_own on answer_events for all to authenticated
using (attempt_id in (select id from attempts))
with check (attempt_id in (select id from attempts));
