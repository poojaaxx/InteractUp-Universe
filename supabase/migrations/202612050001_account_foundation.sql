-- Phase 8A: fresh Supabase database. Reviewed application SQL; never reset a remote.
begin;
create schema if not exists extensions;
create extension if not exists pg_jsonschema with schema extensions;

create function public.valid_growth_shape(value jsonb) returns boolean
language sql immutable set search_path = '' as $$
 select coalesce(octet_length(value::text) <= 250000 and extensions.jsonb_matches_schema('{"$schema":"http://json-schema.org/draft-07/schema#","type":"object","properties":{"version":{"type":"number","const":1},"legacyImported":{"type":"boolean"},"events":{"maxItems":500,"type":"array","items":{"type":"object","properties":{"id":{"type":"string","minLength":1,"maxLength":100,"pattern":"^[a-zA-Z0-9:_-]+$"},"kind":{"type":"string","enum":["direction","audience","review","practice","legacy-practice","reflection","save","plan-step"]},"at":{"anyOf":[{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"},{"type":"null"}]},"goal":{"type":"string","enum":["confidence","connections","ideas"]},"audience":{"type":"string","enum":["all","students","professionals","institutions","companies","participants","founders"]},"initiative":{"type":"string","enum":["fluency","connect","nutrients","launchpad","immersion"]},"reference":{"type":"string","minLength":1,"maxLength":100,"pattern":"^[a-zA-Z0-9:_-]+$"}},"required":["id","kind","at"],"additionalProperties":false}},"saved":{"maxItems":5,"type":"array","items":{"type":"object","properties":{"initiative":{"type":"string","enum":["fluency","connect","nutrients","launchpad","immersion"]},"at":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"}},"required":["initiative","at"],"additionalProperties":false}},"reflections":{"maxItems":20,"type":"array","items":{"type":"object","properties":{"id":{"type":"string","minLength":1,"maxLength":100,"pattern":"^[a-zA-Z0-9:_-]+$"},"text":{"type":"string","minLength":1,"maxLength":1000},"createdAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"},"updatedAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"},"goal":{"type":"string","enum":["confidence","connections","ideas"]},"audience":{"type":"string","enum":["all","students","professionals","institutions","companies","participants","founders"]}},"required":["id","text","createdAt","updatedAt","goal","audience"],"additionalProperties":false}},"plan":{"anyOf":[{"type":"object","properties":{"id":{"type":"string","minLength":1,"maxLength":100,"pattern":"^[a-zA-Z0-9:_-]+$"},"createdAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"},"context":{"type":"object","properties":{"goal":{"type":"string","enum":["confidence","connections","ideas"]},"audience":{"type":"string","enum":["all","students","professionals","institutions","companies","participants","founders"]},"filter":{"type":"string","enum":["all","confidence","connections","ideas"]},"initiative":{"anyOf":[{"type":"string","enum":["fluency","connect","nutrients","launchpad","immersion"]},{"type":"null"}]},"q":{"type":"string","maxLength":80,"pattern":"^[^\\u0000-\\u001f\\u007f]*$"},"type":{"type":"string","enum":["all","speaking","exchange","enterprise","institutional"]},"view":{"type":"string","enum":["auto","directory","immersive"]},"interests":{"maxItems":3,"type":"array","items":{"type":"string","enum":["confidence","connections","ideas"]}}},"required":["goal","audience","filter","initiative","q","type","view","interests"],"additionalProperties":false},"initiative":{"anyOf":[{"type":"string","enum":["fluency","connect","nutrients","launchpad","immersion"]},{"type":"null"}]},"reports":{"type":"object","properties":{"understand":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"},"prepare":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"},"continue":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"}},"additionalProperties":false}},"required":["id","createdAt","context","initiative","reports"],"additionalProperties":false},{"type":"null"}]}},"required":["version","legacyImported","events","saved","reflections","plan"],"additionalProperties":false}'::json, value), false);
$$;
create function public.valid_preferences(value jsonb) returns boolean
language sql immutable set search_path = '' as $$
 select coalesce(octet_length(value::text) <= 250000 and extensions.jsonb_matches_schema('{"$schema":"http://json-schema.org/draft-07/schema#","type":"object","properties":{"goal":{"type":"string","enum":["confidence","connections","ideas"]},"audience":{"type":"string","enum":["all","students","professionals","institutions","companies","participants","founders"]},"filter":{"type":"string","enum":["all","confidence","connections","ideas"]},"initiative":{"anyOf":[{"type":"string","enum":["fluency","connect","nutrients","launchpad","immersion"]},{"type":"null"}]}},"required":["goal","audience","filter","initiative"],"additionalProperties":false}'::json, value), false);
$$;

create function public.valid_request_shape(value jsonb) returns boolean
language sql immutable set search_path = '' as $$
 select coalesce(octet_length(value::text) <= 250000 and extensions.jsonb_matches_schema('{"$schema":"http://json-schema.org/draft-07/schema#","type":"object","properties":{"clientId":{"type":"string","format":"uuid","pattern":"^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$"},"kind":{"type":"string","enum":["participation","institution","company"]},"initiative":{"anyOf":[{"type":"string","enum":["fluency","connect","nutrients","launchpad","immersion"]},{"type":"null"}]},"name":{"type":"string","minLength":1,"maxLength":80},"email":{"type":"string","maxLength":254,"format":"email","pattern":"^(?:[A-Za-z0-9_''+\\-]+\\.)*[A-Za-z0-9_''+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$"},"organization":{"type":"string","maxLength":120},"interest":{"type":"string","enum":["participation","peer-learning","educational-collaboration","community-conversation","other"]},"message":{"type":"string","maxLength":1000},"acknowledged":{"type":"boolean","const":true},"website":{"type":"string","const":""}},"required":["clientId","kind","initiative","name","email","organization","interest","message","acknowledged","website"],"additionalProperties":false}'::json, value), false);
$$;

-- Semantic checks also run in PostgreSQL: direct RPC calls cannot skip them.
create function public.valid_growth(value jsonb) returns boolean
language plpgsql stable set search_path = '' as $$
declare e jsonb; expected text;
begin
 if not public.valid_growth_shape(value) then return false; end if;
 if (select count(*) <> count(distinct x->>'id') from jsonb_array_elements(value->'events') x)
 or (select count(*) <> count(distinct x->>'id') from jsonb_array_elements(value->'reflections') x)
 or (select count(*) <> count(distinct x->>'initiative') from jsonb_array_elements(value->'saved') x) then return false; end if;
 for e in select * from jsonb_array_elements(value->'events') loop
  expected := case e->>'kind'
   when 'direction' then 'direction:' || (e->>'goal')
   when 'audience' then 'audience:' || nullif(e->>'audience','all')
   when 'review' then 'review:' || (e->>'initiative')
   when 'save' then 'save:' || (e->>'initiative')
   when 'reflection' then 'reflection:' || (e->>'reference')
   when 'plan-step' then 'report:' || (e->>'reference')
   when 'legacy-practice' then 'practice:legacy'
   when 'practice' then case when e->>'id' ~ '^practice:[0-9a-fA-F-]{36}$' then e->>'id' end end;
  if expected is null or expected <> e->>'id' then return false; end if;
  if ((e->>'at') is null) <> (e->>'kind' = 'legacy-practice') then return false; end if;
  if e->>'at' is not null and (e->>'at')::timestamptz > now() + interval '5 minutes' then return false; end if;
  if e->>'kind' = 'reflection' and not exists(select 1 from jsonb_array_elements(value->'reflections') n where n->>'id'=e->>'reference') then return false; end if;
  if e->>'kind' = 'plan-step' and not (e->>'reference' ~ '^[a-zA-Z0-9_-]+:(understand|prepare|continue)$') then return false; end if;
 end loop;
 for e in select * from jsonb_array_elements(value->'reflections') loop
  if (e->>'updatedAt')::timestamptz < (e->>'createdAt')::timestamptz or (e->>'updatedAt')::timestamptz > now()+interval '5 minutes' then return false; end if;
 end loop;
 return true;
exception when others then return false;
end $$;

create table public.account_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null default '' check (char_length(display_name) <= 80),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.account_growth (
 user_id uuid primary key references auth.users(id) on delete cascade,
 revision bigint not null default 0 check (revision >= 0),
 record jsonb not null default '{"version":1,"legacyImported":false,"events":[],"saved":[],"reflections":[],"plan":null}' check (public.valid_growth_shape(record)),
 preferences jsonb not null default '{"goal":"confidence","audience":"all","filter":"all","initiative":null}' check (public.valid_preferences(preferences)),
 last_mutation uuid, updated_at timestamptz not null default now()
);
create table public.prototype_requests (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 client_id uuid not null, fingerprint text not null,
 kind text not null check (kind in ('participation','institution','company')),
 initiative text check (initiative in ('fluency','connect','nutrients','launchpad','immersion')),
 contact_name text not null check (char_length(btrim(contact_name)) between 1 and 80),
 contact_email text not null check (char_length(contact_email) <= 254 and contact_email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 organization text not null default '' check (char_length(organization) <= 120),
 interest text not null check (interest in ('participation','peer-learning','educational-collaboration','community-conversation','other')),
 message text not null default '' check (char_length(message) <= 1000),
 acknowledged boolean not null check (acknowledged),
 status text not null default 'stored' check (status in ('stored','withdrawn')),
 created_at timestamptz not null default now(), withdrawn_at timestamptz,
 unique(user_id,client_id), unique(user_id,fingerprint),
 check ((kind = 'participation' and initiative is not null) or (kind <> 'participation' and char_length(btrim(organization)) > 0))
);
create index prototype_requests_owner_date on public.prototype_requests(user_id, created_at desc);
create table public.request_limits (
 user_id uuid not null references auth.users(id) on delete cascade,
 bucket timestamptz not null, attempts integer not null check(attempts between 1 and 20),
 primary key(user_id,bucket)
);

alter table public.account_profiles enable row level security;
alter table public.account_growth enable row level security;
alter table public.prototype_requests enable row level security;
alter table public.request_limits enable row level security;
create policy profile_read on public.account_profiles for select to authenticated using ((select auth.uid()) = user_id);
create policy profile_edit on public.account_profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy growth_read on public.account_growth for select to authenticated using ((select auth.uid()) = user_id);
create policy requests_read on public.prototype_requests for select to authenticated using ((select auth.uid()) = user_id);
create policy requests_delete on public.prototype_requests for delete to authenticated using ((select auth.uid()) = user_id);
-- No direct writes to growth, requests or limits. Only identity-bound RPCs below.
revoke all on public.account_profiles, public.account_growth, public.prototype_requests, public.request_limits from public, anon, authenticated;
grant select on public.account_profiles, public.account_growth, public.prototype_requests to authenticated;
-- Profile mutation is also revision-checked through its RPC.
grant delete on public.prototype_requests to authenticated;

create function public.touch_profile() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;
create trigger account_profile_updated before update on public.account_profiles for each row execute function public.touch_profile();

create function public.read_account_state() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare who uuid := auth.uid(); result jsonb;
begin
 if who is null then raise insufficient_privilege; end if;
 insert into public.account_growth(user_id) values(who) on conflict do nothing;
 insert into public.account_profiles(user_id) values(who) on conflict do nothing;
 select jsonb_build_object('record',g.record,'preferences',g.preferences,'revision',g.revision,'updatedAt',g.updated_at,'displayName',p.display_name)
 into result from public.account_growth g join public.account_profiles p using(user_id) where g.user_id = who;
 return result;
end $$;
create function public.write_account_state(next_record jsonb, next_preferences jsonb, expected_revision bigint, mutation_id uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare who uuid := auth.uid(); current_row public.account_growth;
begin
 if who is null then raise insufficient_privilege; end if;
 if expected_revision is null or expected_revision < 0 or mutation_id is null or not public.valid_growth(next_record) or not public.valid_preferences(next_preferences) then raise check_violation; end if;
 perform public.read_account_state();
 select * into current_row from public.account_growth where user_id = who for update;
 -- Identical retry is safe; reusing an ID for a different payload is not.
 if current_row.last_mutation = mutation_id then
  if current_row.record = next_record and current_row.preferences = next_preferences then return public.read_account_state(); end if;
  raise check_violation;
 end if;
 if current_row.revision is distinct from expected_revision then raise serialization_failure; end if;
 update public.account_growth set record = next_record, preferences = next_preferences, revision = revision + 1, last_mutation = mutation_id, updated_at = now() where user_id = who;
 return public.read_account_state();
end $$;

create function public.write_account_profile(expected_revision bigint, expected_name text, new_name text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare current_row public.account_growth; current_name text;
begin
 if auth.uid() is null then raise insufficient_privilege; end if;
 if expected_revision is null or expected_revision < 0 or new_name is null or char_length(new_name)>80 then raise check_violation; end if;
 perform public.read_account_state();
 select * into current_row from public.account_growth where user_id=auth.uid() for update;
 select display_name into current_name from public.account_profiles where user_id=auth.uid() for update;
 if current_row.revision is distinct from expected_revision or current_name is distinct from expected_name then raise serialization_failure;end if;
 update public.account_profiles set display_name=btrim(new_name) where user_id=auth.uid();
 update public.account_growth set revision=revision+1,last_mutation=null,updated_at=now() where user_id=auth.uid();
 return public.read_account_state();
end $$;

create function public.create_prototype_request(payload jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare who uuid := auth.uid(); existing public.prototype_requests; result public.prototype_requests; mark text; used integer; hour_bucket timestamptz := date_trunc('hour',now());
begin
 if who is null then raise insufficient_privilege; end if;
 if not public.valid_request_shape(payload) then raise check_violation; end if;
 mark := md5((payload - 'clientId' - 'website')::text);
 -- Serialize per owner, including requests from different devices.
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(who::text,0));
 select * into existing from public.prototype_requests where user_id = who and (client_id = (payload->>'clientId')::uuid or fingerprint = mark) limit 1;
 if found then return jsonb_build_object('request',to_jsonb(existing),'duplicate',true); end if;
 select coalesce(sum(attempts),0) into used from public.request_limits where user_id = who and bucket >= date_trunc('hour',now() - interval '24 hours');
 if used >= 20 then raise exception 'request limit' using errcode = 'P0001'; end if;
 -- At most three new requests per hour, twenty per rolling 24 hours.
 select attempts into used from public.request_limits where user_id = who and bucket = hour_bucket;
 if coalesce(used,0) >= 3 then raise exception 'request limit' using errcode = 'P0001'; end if;
 insert into public.request_limits(user_id,bucket,attempts) values(who,hour_bucket,1) on conflict(user_id,bucket) do update set attempts = public.request_limits.attempts + 1;
 delete from public.request_limits where user_id = who and bucket < now() - interval '48 hours';
 insert into public.prototype_requests(user_id,client_id,fingerprint,kind,initiative,contact_name,contact_email,organization,interest,message,acknowledged)
 values(who,(payload->>'clientId')::uuid,mark,payload->>'kind',payload->>'initiative',payload->>'name',payload->>'email',payload->>'organization',payload->>'interest',payload->>'message',true) returning * into result;
 return jsonb_build_object('request',to_jsonb(result),'duplicate',false);
end $$;
create function public.withdraw_prototype_request(request_id uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
 if auth.uid() is null then raise insufficient_privilege; end if;
 update public.prototype_requests set status = 'withdrawn', withdrawn_at = coalesce(withdrawn_at,now()) where id = request_id and user_id = auth.uid();
 return found;
end $$;
create function public.clear_account_data(expected_revision bigint) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare current_row public.account_growth;
begin
 if auth.uid() is null then raise insufficient_privilege; end if;
 if expected_revision is null or expected_revision < 0 then raise check_violation; end if;
 -- Coordinate data clearing with request creation for the same owner.
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(auth.uid()::text,0));
 perform public.read_account_state();
 select * into current_row from public.account_growth where user_id = auth.uid() for update;
 if current_row.revision is distinct from expected_revision then raise serialization_failure; end if;
 update public.account_growth set record = '{"version":1,"legacyImported":true,"events":[],"saved":[],"reflections":[],"plan":null}', preferences = '{"goal":"confidence","audience":"all","filter":"all","initiative":null}', revision = revision + 1, last_mutation = null, updated_at = now() where user_id = auth.uid();
 update public.account_profiles set display_name = '' where user_id = auth.uid();
 delete from public.prototype_requests where user_id = auth.uid();
 -- Retain short-lived rate counters so deletion cannot bypass abuse limits.
 return public.read_account_state();
end $$;

revoke execute on function public.valid_growth_shape(jsonb), public.valid_preferences(jsonb), public.valid_growth(jsonb), public.valid_request_shape(jsonb), public.touch_profile() from public, anon;
revoke execute on function public.read_account_state(), public.write_account_state(jsonb,jsonb,bigint,uuid), public.create_prototype_request(jsonb), public.withdraw_prototype_request(uuid), public.clear_account_data(bigint), public.write_account_profile(bigint,text,text) from public, anon;
grant execute on function public.valid_growth_shape(jsonb), public.valid_preferences(jsonb), public.valid_growth(jsonb), public.valid_request_shape(jsonb) to authenticated;
grant execute on function public.read_account_state(), public.write_account_state(jsonb,jsonb,bigint,uuid), public.create_prototype_request(jsonb), public.withdraw_prototype_request(uuid), public.clear_account_data(bigint), public.write_account_profile(bigint,text,text) to authenticated;
commit;
