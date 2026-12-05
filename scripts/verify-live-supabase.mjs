import fs from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
import { createClient } from '@supabase/supabase-js';
const output = 'tmp/phase-8b/live-api-results.json';
const checks = [], timings = [];
let phase = 'configuration';
const clients = [];
function check(value, label) { if (!value)
    throw new Error(label); checks.push(label); }
function client() { return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }); }
async function rpc(c, name, args = {}) { const start = performance.now(); const result = await c.rpc(name, args); timings.push({ operation: name, ms: Math.round(performance.now() - start), ok: !result.error, code: result.error?.code }); return result; }
async function state(c) { const result = await rpc(c, 'read_account_state'); check(!result.error && !!result.data, 'owner state read succeeds'); return result.data; }
const blank = () => ({ version: 1, legacyImported: true, events: [], saved: [], reflections: [], plan: null });
const prefs = { goal: 'confidence', audience: 'students', filter: 'all', initiative: 'fluency' };
async function write(c, current, record, preferences = current.preferences, mutation = crypto.randomUUID()) {
    const result = await rpc(c, 'write_account_state', { next_record: record, next_preferences: preferences, expected_revision: current.revision, mutation_id: mutation });
    check(!result.error, `owner state mutation succeeds at ${phase}`);
    return result.data;
}
try {
    process.loadEnvFile('.env.local');
    process.loadEnvFile('.env.test.local');
    for (const key of ['NEXT_PUBLIC_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'PHASE8_TEST_A_EMAIL', 'PHASE8_TEST_A_PASSWORD', 'PHASE8_TEST_B_EMAIL', 'PHASE8_TEST_B_PASSWORD'])
        check(!!process.env[key], 'required private configuration present');
    const a = client(), b = client(), anon = client();
    clients.push(a, b);
    const identities = [];
    for (const [label, c] of [['A', a], ['B', b]]) {
        phase = `authenticate-${label}`;
        const start = performance.now();
        const result = await c.auth.signInWithPassword({ email: process.env[`PHASE8_TEST_${label}_EMAIL`], password: process.env[`PHASE8_TEST_${label}_PASSWORD`] });
        check(!result.error && !!result.data.user, `real account ${label} signs in`);
        identities.push(result.data.user.id);
        timings.push({ operation: `signin-${label}`, ms: Math.round(performance.now() - start), ok: true });
        const validated = await c.auth.getUser();
        check(!validated.error && validated.data.user?.id === result.data.user.id, `account ${label} identity validated by Auth`);
    }
    const [aid, bid] = identities;
    check(aid !== bid, 'two distinct authenticated identities');
    let sa = await state(a), sb = await state(b);
    for (const [label, s, c] of [['A', sa, a], ['B', sb, b]]) {
        check(!s.record.events.length && !s.record.saved.length && !s.record.reflections.length && !s.record.plan && !s.displayName, `test account ${label} has no pre-existing application data`);
        const rows = await c.from('prototype_requests').select('id').limit(1);
        check(!rows.error && rows.data.length === 0, `test account ${label} has no pre-existing requests`);
    }
    phase = 'create-owned-growth';
    const at = sa.updatedAt, noteId = crypto.randomUUID(), planId = crypto.randomUUID();
    let ra = { ...blank(), events: [{ id: 'direction:confidence', kind: 'direction', at, goal: 'confidence' }, { id: 'review:fluency', kind: 'review', at, initiative: 'fluency' }, { id: 'save:fluency', kind: 'save', at, initiative: 'fluency' }, { id: `reflection:${noteId}`, kind: 'reflection', at, reference: noteId, goal: 'confidence', audience: 'students' }], saved: [{ initiative: 'fluency', at }], reflections: [{ id: noteId, text: 'Synthetic Phase 8B private test note.', createdAt: at, updatedAt: at, goal: 'confidence', audience: 'students' }], plan: { id: planId, createdAt: at, context: { ...prefs, q: '', type: 'all', view: 'auto', interests: [] }, initiative: 'fluency', reports: {} } };
    const initialRevision = sa.revision, mutationId = crypto.randomUUID();
    sa = await write(a, sa, ra, prefs, mutationId);
    check(sa.revision === initialRevision + 1, 'revision advances after actual write');
    const replay = await rpc(a, 'write_account_state', { next_record: ra, next_preferences: prefs, expected_revision: initialRevision, mutation_id: mutationId });
    check(!replay.error && replay.data.revision === sa.revision, 'identical network retry is idempotent');
    const reused = await rpc(a, 'write_account_state', { next_record: ra, next_preferences: { ...prefs, goal: 'ideas' }, expected_revision: sa.revision, mutation_id: mutationId });
    check(reused.error?.code === '23514', 'mutation ID cannot be reused for different content');
    const stale = await rpc(a, 'write_account_state', { next_record: ra, next_preferences: prefs, expected_revision: initialRevision, mutation_id: crypto.randomUUID() });
    check(stale.error?.code === '40001', 'stale state revision rejected by actual PostgreSQL');
    const nullState = await rpc(a, 'write_account_state', { next_record: ra, next_preferences: prefs, expected_revision: null, mutation_id: crypto.randomUUID() });
    check(nullState.error?.code === '23514', 'NULL state revision rejected through direct RPC');
    phase = 'profile';
    const profile = await rpc(a, 'write_account_profile', { expected_revision: sa.revision, expected_name: '', new_name: 'Phase 8B synthetic profile' });
    check(!profile.error, 'profile creation/update succeeds');
    sa = profile.data;
    const staleProfile = await rpc(a, 'write_account_profile', { expected_revision: sa.revision, expected_name: '', new_name: 'Stale synthetic edit' });
    check(staleProfile.error?.code === '40001', 'stale profile name rejected');
    const nullProfile = await rpc(a, 'write_account_profile', { expected_revision: null, expected_name: sa.displayName, new_name: 'Rejected' });
    check(nullProfile.error?.code === '23514', 'NULL profile revision rejected');
    phase = 'growth-update';
    const practiceId = crypto.randomUUID(), date = sa.updatedAt;
    ra = { ...sa.record, events: [...sa.record.events, { id: `practice:${practiceId}`, kind: 'practice', at: date, goal: 'confidence', audience: 'students', initiative: 'fluency' }, { id: 'practice:legacy', kind: 'legacy-practice', at: null }, { id: `report:${planId}:continue`, kind: 'plan-step', at: date, reference: `${planId}:continue`, goal: 'confidence', audience: 'students' }], reflections: sa.record.reflections.map(note => ({ ...note, text: 'Synthetic Phase 8B edited test note.', updatedAt: date })), plan: { ...sa.record.plan, reports: { continue: date } } };
    sa = await write(a, sa, ra);
    const retrieved = await state(a);
    check(retrieved.record.saved.length === 1 && retrieved.record.reflections.length === 1 && retrieved.record.plan?.reports.continue, 'saved reference, reflection edit, plan and self-report persist');
    check(retrieved.record.events.some(e => e.kind === 'practice') && retrieved.record.events.find(e => e.kind === 'legacy-practice')?.at === null, 'practice event and unknown legacy date persist');
    phase = 'seed-owner-B';
    const bnote = crypto.randomUUID();
    sb = await write(b, sb, { ...blank(), events: [{ id: `reflection:${bnote}`, kind: 'reflection', reference: bnote, at: sb.updatedAt, goal: 'ideas', audience: 'founders' }], saved: [{ initiative: 'launchpad', at: sb.updatedAt }], reflections: [{ id: bnote, text: 'Synthetic owner B private test note.', createdAt: sb.updatedAt, updatedAt: sb.updatedAt, goal: 'ideas', audience: 'founders' }], plan: { ...ra.plan, id: crypto.randomUUID() } }, prefs);
    const payload = { clientId: crypto.randomUUID(), kind: 'participation', initiative: 'fluency', name: 'Phase 8B Synthetic B', email: process.env.PHASE8_TEST_B_EMAIL, organization: '', interest: 'participation', message: 'Synthetic test request only.', acknowledged: true, website: '' };
    const created = await rpc(b, 'create_prototype_request', { payload });
    check(!created.error && created.data.request.status === 'stored', 'actual owner B prototype request stored');
    const requestId = created.data.request.id;
    phase = 'two-account-isolation';
    for (const table of ['account_profiles', 'account_growth', 'prototype_requests']) {
        const foreign = await a.from(table).select(table === 'prototype_requests' ? 'id' : 'user_id').eq('user_id', bid);
        check(!foreign.error && foreign.data.length === 0, `account A cannot read B ${table}`);
        const unauth = await anon.from(table).select(table === 'prototype_requests' ? 'id' : 'user_id').limit(1);
        check(!!unauth.error, `anonymous cannot read ${table}`);
    }
    for (const [table, values] of [['account_profiles', { display_name: 'Forbidden' }], ['account_growth', { record: blank() }]]) {
        const foreign = await a.from(table).update(values).eq('user_id', bid);
        check(!!foreign.error, `direct cross-account update denied for ${table}`);
    }
    const directInsert = await a.from('prototype_requests').insert({ user_id: bid, client_id: crypto.randomUUID(), fingerprint: 'forged', kind: 'participation', initiative: 'fluency', contact_name: 'Forbidden', contact_email: 'synthetic@example.invalid', organization: '', interest: 'participation', message: '', acknowledged: true });
    check(!!directInsert.error, 'forged owner direct request insertion denied');
    const foreignDelete = await a.from('prototype_requests').delete().eq('id', requestId).select('id');
    check(!foreignDelete.error && foreignDelete.data.length === 0, 'account A cannot delete B request');
    const foreignWithdraw = await rpc(a, 'withdraw_prototype_request', { request_id: requestId });
    check(!foreignWithdraw.error && foreignWithdraw.data === false, 'account A cannot withdraw B request');
    const bRows = await b.from('prototype_requests').select('id,status').eq('id', requestId);
    check(!bRows.error && bRows.data.length === 1 && bRows.data[0].status === 'stored', 'B request remains after attempted foreign mutations');
    const forged = await rpc(a, 'write_account_state', { next_record: blank(), next_preferences: prefs, expected_revision: sa.revision, mutation_id: crypto.randomUUID(), user_id: bid });
    check(!!forged.error, 'RPC refuses supplied target ownership parameter');
    const malformed = await rpc(a, 'write_account_state', { next_record: { ...blank(), milestones: ['all'] }, next_preferences: prefs, expected_revision: sa.revision, mutation_id: crypto.randomUUID() });
    check(malformed.error?.code === '23514', 'direct RPC cannot bypass validation with milestone instructions');
    for (const [name, args] of [['read_account_state', {}], ['write_account_state', { next_record: blank(), next_preferences: prefs, expected_revision: 0, mutation_id: crypto.randomUUID() }], ['clear_account_data', { expected_revision: 0 }], ['create_prototype_request', { payload }]]) {
        const denied = await rpc(anon, name, args);
        check(!!denied.error, `anonymous cannot execute ${name}`);
    }
    const bAfter = await state(b);
    check(JSON.stringify(bAfter.record) === JSON.stringify(sb.record), 'B private aggregate unchanged by A attacks');
    phase = 'owner-withdraw-delete';
    const duplicate = await rpc(b, 'create_prototype_request', { payload });
    check(!duplicate.error && duplicate.data.duplicate && duplicate.data.request.id === requestId, 'same request retry deduplicates in database');
    const duplicateContent = await rpc(b, 'create_prototype_request', { payload: { ...payload, clientId: crypto.randomUUID() } });
    check(!duplicateContent.error && duplicateContent.data.duplicate, 'same content with new operation ID deduplicates');
    const withdrawal = await rpc(b, 'withdraw_prototype_request', { request_id: requestId });
    check(!withdrawal.error && withdrawal.data === true, 'owner can withdraw actual request');
    const withdrawn = await b.from('prototype_requests').select('status,withdrawn_at').eq('id', requestId).single();
    check(!withdrawn.error && withdrawn.data.status === 'withdrawn' && !!withdrawn.data.withdrawn_at, 'withdrawal status/date are actually stored');
    const deletion = await b.from('prototype_requests').delete().eq('id', requestId).select('id');
    check(!deletion.error && deletion.data.length === 1, 'owner can delete actual request');
    phase = 'delete-growth-fields';
    sa = await state(a);
    sa = await write(a, sa, { ...sa.record, reflections: [], events: sa.record.events.filter(e => e.kind !== 'reflection') });
    check(sa.record.reflections.length === 0, 'reflection deletion persists');
    sa = await write(a, sa, { ...sa.record, saved: [] });
    check(sa.record.saved.length === 0, 'saved reference removal persists');
    sa = await write(a, sa, { ...sa.record, plan: null });
    check(sa.record.plan === null, 'plan deletion persists');
    const nullClear = await rpc(a, 'clear_account_data', { expected_revision: null });
    check(nullClear.error?.code === '23514', 'NULL application-data deletion revision denied');
    const clearA = await rpc(a, 'clear_account_data', { expected_revision: sa.revision });
    check(!clearA.error && !clearA.data.record.events.length && !clearA.data.displayName, 'owner application-data deletion clears activity/profile');
    const stillB = await state(b);
    check(stillB.record.reflections.length === 1, 'clearing A does not delete B reflections');
    const clearB = await rpc(b, 'clear_account_data', { expected_revision: stillB.revision });
    check(!clearB.error && !clearB.data.record.reflections.length, 'B explicitly clears its own synthetic data');
    for (const c of [a, b]) {
        const user = await c.auth.getUser();
        check(!user.error && !!user.data.user, 'application-data clearing preserves login identity');
    }
    const report = { status: 'passed', scope: 'Actual hosted Supabase Auth and authenticated REST/RPC; dedicated synthetic accounts only', checks, timings, emailDeliveryVerified: false, notes: 'No credentials, tokens, IDs, contact emails or reflection content are recorded. Account A/B growth data cleared through their own RPCs; B request quota counter remains by design.' };
    await fs.mkdir('tmp/phase-8b', { recursive: true });
    await fs.writeFile(output, JSON.stringify(report, null, 2));
    console.log(JSON.stringify({ status: 'passed', checks: checks.length, report: output }));
}
catch (error) {
    await fs.mkdir('tmp/phase-8b', { recursive: true });
    await fs.writeFile(output, JSON.stringify({ status: 'failed', phase, check: error.message, checks, timings }, null, 2));
    console.log(JSON.stringify({ status: 'failed', phase, check: error.message }));
    process.exitCode = 1;
}
finally {
    for (const c of clients)
        try {
            await c.auth.signOut({ scope: 'local' });
        }
        catch { /* Never print session errors. */ }
}
