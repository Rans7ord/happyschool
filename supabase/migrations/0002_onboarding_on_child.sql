-- Every new child gets an onboarding row in the same transaction.
create function add_child_onboarding() returns trigger
language plpgsql set search_path = '' as $$
begin
  insert into public.child_onboarding (child_id) values (new.id);
  return new;
end $$;

create trigger children_onboarding
after insert on children
for each row execute function add_child_onboarding();
