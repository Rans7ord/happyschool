-- Test data only. Everything is rolled back.
begin;

insert into auth.users (id) values
  ('00000000-0000-0000-0000-00000000000a'),
  ('00000000-0000-0000-0000-00000000000b');

set local role authenticated;

do $$
declare
  a_parent uuid;
  a_child uuid;
  n int;
begin
  -- Parent A
  perform set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-00000000000a"}', true);
  insert into parents (auth_user_id) values ('00000000-0000-0000-0000-00000000000a') returning id into a_parent;

  begin
    insert into children (parent_id, nickname, class_level) values (a_parent, 'Test', 'kg1');
    raise exception 'FAIL: child created without consent';
  exception when insufficient_privilege then null;
  end;

  insert into consent_records (parent_id, policy_version) values (a_parent, 'test');
  insert into children (parent_id, nickname, class_level) values (a_parent, 'Test', 'kg1') returning id into a_child;
  if not exists (select 1 from child_onboarding where child_id = a_child) then
    raise exception 'FAIL: no onboarding row created';
  end if;

  -- Parent B
  perform set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-00000000000b"}', true);

  select (select count(*) from parents) + (select count(*) from consent_records)
       + (select count(*) from children) + (select count(*) from child_onboarding) into n;
  if n <> 0 then raise exception 'FAIL: B can read A''s rows'; end if;

  update children set nickname = 'Changed' where id = a_child;
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'FAIL: B can change A''s child'; end if;

  update child_onboarding set stage = 'completed' where child_id = a_child;
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'FAIL: B can change A''s onboarding'; end if;

  begin
    insert into children (parent_id, nickname, class_level) values (a_parent, 'Intruder', 'kg1');
    raise exception 'FAIL: B added a child to A';
  exception when insufficient_privilege then null;
  end;
end $$;

rollback;
select 'RLS tests passed' as result;
