-- Read-only metadata checks after a successful migration, no personal rows.
select public.valid_growth_shape('{"version":1,"legacyImported":false,"events":[],"saved":[],"reflections":[],"plan":null}'::jsonb) as empty_growth_shape_valid,
 public.valid_growth('{"version":1,"legacyImported":true,"events":[{"id":"practice:legacy","kind":"legacy-practice","at":null}],"saved":[],"reflections":[],"plan":null}'::jsonb) as legacy_date_preserved,
 public.valid_preferences('{"goal":"confidence","audience":"all","filter":"all","initiative":null}'::jsonb) as preferences_valid;

select c.relname as table_name, c.relrowsecurity as rls_enabled
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relname in
 ('account_profiles','account_growth','prototype_requests','request_limits')
order by c.relname;

select p.proname, p.prosecdef as security_definer, p.proconfig as function_settings
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public' and p.proname in
 ('read_account_state','write_account_state','write_account_profile',
  'create_prototype_request','withdraw_prototype_request','clear_account_data')
order by p.proname;

select tablename, policyname, roles, cmd, qual, with_check
from pg_policies where schemaname='public' and tablename in
 ('account_profiles','account_growth','prototype_requests','request_limits')
order by tablename, policyname;

select table_name,grantee,privilege_type
from information_schema.role_table_grants
where table_schema='public' and table_name in
 ('account_profiles','account_growth','prototype_requests','request_limits')
and grantee in ('anon','authenticated','PUBLIC')
order by table_name,grantee,privilege_type;

select p.proname,
 has_function_privilege('anon',p.oid,'execute') as anon_execute,
 has_function_privilege('authenticated',p.oid,'execute') as authenticated_execute
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public' and p.proname in
 ('read_account_state','write_account_state','write_account_profile',
  'create_prototype_request','withdraw_prototype_request','clear_account_data')
order by p.proname;
