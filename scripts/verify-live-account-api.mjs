import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { createServerClient } from '@supabase/ssr';
process.loadEnvFile('.env.local');
process.loadEnvFile('.env.test.local');
await fs.mkdir('tmp/phase-8b', { recursive: true });
const base = 'http://127.0.0.1:3000', checks = [], timings = [];
let phase = 'authentication';
const browser = await chromium.launch({ channel: "chrome" });
let context, auth;
function check(condition, label) { if (!condition)
    throw new Error(label); checks.push(label); }
async function call(path, method = 'GET', body) { const start = performance.now(); const response = await context.request.fetch(base + '/api/account/' + path, { method, headers: method === 'GET' ? {} : { Origin: base, 'Content-Type': 'application/json' }, ...(body !== undefined ? { data: body } : {}) }); const data = await response.json(); timings.push({ path, method, status: response.status(), ms: Math.round(performance.now() - start) }); return { status: response.status(), data, headers: response.headers() }; }
try {
    let jar = [];
    auth = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: { getAll: () => jar, setAll: values => { for (const item of values) {
                jar = jar.filter(old => old.name !== item.name);
                jar.push(item);
            } } } });
    const login = await auth.auth.signInWithPassword({ email: process.env.PHASE8_TEST_A_EMAIL, password: process.env.PHASE8_TEST_A_PASSWORD });
    check(!login.error && !!login.data.user, 'normal hosted Auth supplies actual SSR test session');
    const owner = login.data.user.id;
    context = await browser.newContext();
    await context.addCookies(jar.map(c => ({ name: c.name, value: c.value, url: base, httpOnly: !!c.options?.httpOnly, secure: !!c.options?.secure, sameSite: 'Lax', ...(c.options?.maxAge ? { expires: Math.floor(Date.now() / 1000) + c.options.maxAge } : {}) })));
    let current = await call('state');
    check(current.status === 200 && current.data.user.id === owner, 'real SSR-cookie request loads authenticated owner state');
    check(current.headers['cache-control'].includes('no-store') && current.headers.vary.includes('Cookie'), 'private API response is not publicly cached');
    let state = current.data;
    check(!state.record.events.length && !state.record.saved.length && !state.record.reflections.length && !state.record.plan && !state.displayName, 'dedicated account starts empty before API import tests');
    const at = state.updatedAt, noteId = crypto.randomUUID(), planId = crypto.randomUUID(), preferences = { goal: 'ideas', audience: 'founders', filter: 'all', initiative: 'launchpad' }, local = { version: 1, legacyImported: true, events: [{ id: 'direction:ideas', kind: 'direction', at, goal: 'ideas' }, { id: 'practice:legacy', kind: 'legacy-practice', at: null }, { id: `reflection:${noteId}`, kind: 'reflection', at, reference: noteId, goal: 'ideas', audience: 'founders' }], saved: [{ initiative: 'launchpad', at }], reflections: [{ id: noteId, text: 'Synthetic import note; never included in verification output.', createdAt: at, updatedAt: at, goal: 'ideas', audience: 'founders' }], plan: { id: planId, createdAt: at, context: { ...preferences, q: '', type: 'all', view: 'auto', interests: [] }, initiative: 'launchpad', reports: {} } };
    phase = 'consent-and-import';
    const body = { accountId: owner, revision: state.revision, mutationId: crypto.randomUUID(), record: local, preferences, includeReflections: false, useLocalPlan: false, useLocalPreferences: false, consent: false };
    const declined = await call('import', 'POST', body);
    check(declined.status === 400, 'server rejects missing general import consent');
    const sanitized = { ...local, reflections: [], plan: null, events: local.events.filter(e => e.kind !== 'reflection') };
    check(!JSON.stringify(sanitized).includes(local.reflections[0].text), 'unselected reflection text excluded from constructed API payload');
    const first = await call('import', 'POST', { ...body, consent: true, record: sanitized });
    check(first.status === 200, 'consented import persists through live application endpoint');
    state = first.data;
    check(!state.record.reflections.length && !state.record.plan && state.preferences.goal === 'confidence', 'unselected notes, plan and preferences are not imported');
    check(state.record.events.find(e => e.kind === 'legacy-practice')?.at === null, 'application import preserves unknown legacy timestamp');
    const counts = state.record.events.length;
    const again = await call('import', 'POST', { ...body, consent: true, record: sanitized, revision: state.revision, mutationId: crypto.randomUUID() });
    check(again.status === 200 && again.data.record.events.length === counts, 'repeated API import does not duplicate activity');
    state = again.data;
    const chosen = await call('import', 'POST', { ...body, consent: true, includeReflections: true, useLocalPlan: true, useLocalPreferences: true, revision: state.revision, mutationId: crypto.randomUUID() });
    check(chosen.status === 200, 'separate reflection, plan and preference choices persist');
    state = chosen.data;
    check(state.record.reflections.length === 1 && state.record.plan?.id === planId && state.preferences.goal === 'ideas', 'selected private note and plan/preferences stored under owner');
    const preserved = await call('import', 'POST', { ...body, consent: true, includeReflections: true, useLocalPlan: false, useLocalPreferences: false, revision: state.revision, mutationId: crypto.randomUUID(), record: { ...local, reflections: [{ ...local.reflections[0], text: 'Conflicting synthetic edit.' }], plan: null } });
    check(preserved.status === 200 && preserved.data.record.reflections[0].text === state.record.reflections[0].text && preserved.data.record.plan.id === planId, 'existing account note and plan win unselected/colliding imports');
    state = preserved.data;
    const stale = await call('import', 'POST', { ...body, consent: true, revision: 0, mutationId: crypto.randomUUID() });
    check(stale.status === 409, 'stale import rejected by live application API');
    phase = 'ownership-input-and-origin';
    const wrongOwner = await call('state', 'PUT', { accountId: crypto.randomUUID(), revision: state.revision, mutationId: crypto.randomUUID(), record: state.record, preferences: state.preferences });
    check(wrongOwner.status === 401, 'application rejects expected-owner mismatch');
    const invalid = await call('state', 'PUT', { accountId: owner, revision: null, mutationId: crypto.randomUUID(), record: state.record, preferences: state.preferences });
    check(invalid.status === 400, 'application rejects null revisions before SQL');
    const hostile = await context.request.put(base + '/api/account/state', { headers: { Origin: 'https://external.invalid' }, data: {} });
    check(hostile.status() === 403, 'authenticated cross-origin mutation is blocked');
    const large = await call('state', 'PUT', { padding: 'x'.repeat(270000) });
    check(large.status === 413, 'bounded reader rejects oversized authenticated payload');
    phase = 'profile-and-deletion';
    const profile = await call('profile', 'PUT', { accountId: owner, revision: state.revision, expectedName: '', displayName: 'Synthetic app profile' });
    check(profile.status === 200, 'profile persists through application API');
    state = profile.data;
    const staleName = await call('profile', 'PUT', { accountId: owner, revision: state.revision, expectedName: '', displayName: 'Stale synthetic profile' });
    check(staleName.status === 409, 'application maps stale profile conflict to 409');
    const unconfirmed = await call('data', 'DELETE', { accountId: owner, revision: state.revision, confirmation: 'NO' });
    check(unconfirmed.status === 400, 'typed application-data deletion confirmation required');
    const wrongDelete = await call('data', 'DELETE', { accountId: crypto.randomUUID(), revision: state.revision, confirmation: 'DELETE MY PROTOTYPE DATA' });
    check(wrongDelete.status === 401, 'deletion rejects an account-switch mismatch');
    const cleared = await call('data', 'DELETE', { accountId: owner, revision: state.revision, confirmation: 'DELETE MY PROTOTYPE DATA' });
    check(cleared.status === 200 && !cleared.data.record.events.length && !cleared.data.record.reflections.length && !cleared.data.record.plan && !cleared.data.displayName, 'confirmed owner deletion actually clears application data');
    const still = await call('state');
    check(still.status === 200 && still.data.user.id === owner, 'application deletion leaves login identity intact');
    const logout = await call('sign-out', 'POST', {});
    check(logout.status === 200, 'real application sign-out succeeds');
    const denied = await call('state');
    check(denied.status === 401, 'signed-out cookie context loses private API access');
    const guest = await call('bootstrap');
    check(guest.status === 200 && guest.data.authenticated === false, 'signed-out bootstrap returns normal guest state');
    await fs.writeFile('tmp/phase-8b/live-application-api-results.json', JSON.stringify({ status: 'passed', scope: 'Actual SSR session from normal hosted Auth; real local handlers and hosted database, no mocked backend', assertions: checks.length, checks, timings, browserSigninFormTested: false, emailDeliveryVerified: false }, null, 2));
    console.log(JSON.stringify({ status: 'passed', assertions: checks.length, report: 'tmp/phase-8b/live-application-api-results.json' }));
}
catch (error) {
    await fs.writeFile('tmp/phase-8b/live-application-api-results.json', JSON.stringify({ status: 'failed', phase, check: error.message, checks, timings }, null, 2));
    console.log(JSON.stringify({ status: 'failed', phase, check: error.message }));
    process.exitCode = 1;
}
finally {
    await context?.close();
    if (auth)
        try {
            await auth.auth.signOut({ scope: 'local' });
        }
        catch { /* No private session output. */ }
    await browser.close();
}
