-- Prepared integration test, NOT a claim of execution. Run only in a dedicated
-- migrated test project as its SQL owner. Synthetic auth identities are rolled back.
begin;
insert into auth.users(id,email) values
 ('00000000-0000-4000-8000-000000008001','phase8-a@example.invalid'),
 ('00000000-0000-4000-8000-000000008002','phase8-b@example.invalid');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000008002',true);
select public.read_account_state();
select public.write_account_state('{"version":1,"legacyImported":true,"events":[],"saved":[],"reflections":[{"id":"note-b","text":"Synthetic owner B note","createdAt":"2026-12-01T00:00:00Z","updatedAt":"2026-12-01T00:00:00Z","goal":"ideas","audience":"all"}],"plan":null}', '{"goal":"ideas","audience":"all","filter":"all","initiative":null}',0,'00000000-0000-4000-8000-000000000001');
select public.create_prototype_request('{"clientId":"00000000-0000-4000-8000-000000000002","kind":"participation","initiative":"fluency","name":"Synthetic B","email":"phase8-b@example.invalid","organization":"","interest":"participation","message":"Test only","acknowledged":true,"website":""}');
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000008001',true);
select public.read_account_state();
do $$ begin
 if exists(select 1 from public.account_growth where user_id='00000000-0000-4000-8000-000000008002') then raise exception 'RLS leaked B growth/reflections/plan'; end if;
 if exists(select 1 from public.prototype_requests where user_id='00000000-0000-4000-8000-000000008002') then raise exception 'RLS leaked B submission'; end if;
 begin update public.account_profiles set display_name='Forbidden' where user_id='00000000-0000-4000-8000-000000008002';raise exception 'Direct profile mutation allowed';exception when insufficient_privilege then null;end;
 delete from public.prototype_requests where user_id='00000000-0000-4000-8000-000000008002';
 if found then raise exception 'RLS allowed B request deletion'; end if;
 begin update public.account_growth set record='{}';raise exception 'Direct growth mutation was allowed';exception when insufficient_privilege then null;end;
 begin perform public.write_account_state('{"version":1,"legacyImported":true,"events":[],"saved":[],"reflections":[],"plan":null}','{"goal":"ideas","audience":"all","filter":"all","initiative":null}',999,'00000000-0000-4000-8000-000000000003');raise exception 'Stale revision accepted';exception when serialization_failure then null;end;
 begin perform public.write_account_state('{"version":1,"legacyImported":true,"events":[],"saved":[],"reflections":[],"plan":null}','{"goal":"ideas","audience":"all","filter":"all","initiative":null}',null,'00000000-0000-4000-8000-000000000004');raise exception 'NULL growth revision accepted';exception when check_violation then null;end;
 begin perform public.write_account_profile(null,'','Unwanted');raise exception 'NULL profile revision accepted';exception when check_violation then null;end;
 begin perform public.clear_account_data(null);raise exception 'NULL deletion revision accepted';exception when check_violation then null;end;
end $$;
select public.write_account_state('{"version":1,"legacyImported":true,"events":[],"saved":[],"reflections":[],"plan":null}','{"goal":"ideas","audience":"all","filter":"all","initiative":null}',0,'00000000-0000-4000-8000-000000000005');
do $$ begin
 begin perform public.write_account_state('{"version":1,"legacyImported":true,"events":[],"saved":[],"reflections":[],"plan":null}','{"goal":"confidence","audience":"all","filter":"all","initiative":null}',1,'00000000-0000-4000-8000-000000000005');raise exception 'Mutation ID reused for different content';exception when check_violation then null;end;
end $$;
set local role anon;
do $$ begin
 begin perform public.read_account_state();raise exception 'Anonymous private RPC allowed';exception when insufficient_privilege then null;end;
 begin perform 1 from public.prototype_requests;raise exception 'Anonymous submission read allowed';exception when insufficient_privilege then null;end;
end $$;
reset role;
rollback;
