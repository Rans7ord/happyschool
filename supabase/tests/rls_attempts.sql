-- Test data only. Everything is rolled back.
begin;
insert into auth.users (id) values
  ('00000000-0000-0000-0000-0000000000a1'),
  ('00000000-0000-0000-0000-0000000000b1');
set local role authenticated;

do $$
declare
  a_parent uuid; a_child uuid; a_attempt uuid; n int;
begin
  perform set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1"}', true);
  insert into parents (auth_user_id) values ('00000000-0000-0000-0000-0000000000a1') returning id into a_parent;
  insert into consent_records (parent_id, policy_version) values (a_parent, 'test');
  insert into children (parent_id, nickname, class_level) values (a_parent, 'Test', 'kg1') returning id into a_child;
  insert into attempts (child_id, activity, version) values (a_child, 'counting', 1) returning id into a_attempt;
  insert into answer_events (attempt_id, question_index, response, is_correct) values (a_attempt, 0, 2, true);

  perform set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000b1"}', true);
  select (select count(*) from attempts) + (select count(*) from answer_events) into n;
  if n <> 0 then raise exception 'FAIL: B can read A''s answers'; end if;

  update attempts set completed_at = now() where id = a_attempt;
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'FAIL: B can change A''s attempt'; end if;

  begin
    insert into attempts (child_id, activity, version) values (a_child, 'counting', 1);
    raise exception 'FAIL: B added an attempt for A''s child';
  exception when insufficient_privilege then null;
  end;

  begin
    insert into answer_events (attempt_id, question_index, response, is_correct) values (a_attempt, 1, 1, true);
    raise exception 'FAIL: B added an answer to A''s attempt';
  exception when insufficient_privilege then null;
  end;
end $$;

rollback;
select 'Attempt RLS tests passed' as result;
