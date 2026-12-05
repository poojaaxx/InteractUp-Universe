-- Read-only. Run in the intended development project's SQL Editor before DDL.
select name, to_regclass('public.' || name) is not null as exists
from unnest(array['account_profiles','account_growth','prototype_requests','request_limits']) as entries(name);

select p.proname, pg_get_function_identity_arguments(p.oid) as arguments
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public' and p.proname in (
 'valid_growth_shape','valid_preferences','valid_request_shape','valid_growth',
 'touch_profile','read_account_state','write_account_state','write_account_profile',
 'create_prototype_request','withdraw_prototype_request','clear_account_data'
) order by p.proname;

select e.extname, n.nspname as extension_schema
from pg_extension e join pg_namespace n on n.oid=e.extnamespace
where e.extname='pg_jsonschema';
