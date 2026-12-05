// Real wall-clock expiry. No clock mocks, modified JWTs, project-setting changes,
// administrative keys, personal account data, storage snapshots or token logs.
import fs from 'node:fs/promises';
import { request } from '@playwright/test';
import { createServerClient } from '@supabase/ssr';

process.loadEnvFile('.env.local');
process.loadEnvFile('.env.test.local');
await fs.mkdir('tmp/phase-8b', { recursive: true });
const output = 'tmp/phase-8b/natural-session-results.json';
const base = 'http://127.0.0.1:3000';
const checks = [], clients = [], contexts = [];
let phase = 'sign-in', waitedSeconds = 0;
function check(condition, label) {
  if (!condition) throw Object.assign(new Error(label), { safeCheck: label });
  checks.push(label);
}
async function save(status, extra = {}) {
  await fs.writeFile(output, JSON.stringify({ status, phase, waitedSeconds, checks, ...extra }, null, 2));
}
async function session(label) {
  let jar = [];
  const auth = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    auth: { autoRefreshToken: false },
    cookies: {
      getAll: () => jar,
      setAll: values => { for (const item of values) { jar = jar.filter(old => old.name !== item.name); jar.push(item); } },
    },
  });
  clients.push(auth);
  const login = await auth.auth.signInWithPassword({ email: process.env[`PHASE8_TEST_${label}_EMAIL`], password: process.env[`PHASE8_TEST_${label}_PASSWORD`] });
  check(!login.error && !!login.data.session && !!login.data.user, `dedicated ${label} signs in through actual hosted Auth`);
  await auth.auth.stopAutoRefresh();
  const context = await request.newContext({ baseURL: base, storageState: { origins: [], cookies: jar.map(c => ({ name: c.name, value: c.value, domain: '127.0.0.1', path: '/', expires: -1, httpOnly: true, secure: false, sameSite: 'Lax' })) } });
  contexts.push(context);
  const baseline = await context.get('/api/account/state');
  check(baseline.status() === 200 && (await baseline.json()).user.id === login.data.user.id, `${label} baseline application session validates actual owner`);
  return { auth, context, owner: login.data.user.id, initial: login.data.session };
}
function cookieSession(cookies) {
  const pieces = cookies.filter(c => /-auth-token(?:\.\d+)?$/.test(c.name)).sort((a,b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  const value = pieces.map(c => c.value).join('');
  if (!value.startsWith('base64-')) return null;
  try { return JSON.parse(Buffer.from(value.slice(7), 'base64url').toString('utf8')); } catch { return null; }
}
try {
  const a = await session('A'), b = await session('B');
  check(a.owner !== b.owner, 'two distinct synthetic identities');
  // Keep B's original cookie only in this isolated test client's memory.
  // Its refresh grant is genuinely revoked, not removed or forged locally.
  const revoked = await b.auth.auth.signOut({ scope: 'local' });
  check(!revoked.error, 'B refresh grant revoked through its normal authenticated sign-out');
  const deadline = Math.max(a.initial.expires_at, b.initial.expires_at) * 1000 + 4000;
  check(Number.isFinite(deadline) && deadline > Date.now() && deadline - Date.now() < 86400000, 'actual issued expiry timestamps are bounded and in the future');
  const started = Date.now();
  phase = 'waiting-for-actual-expiry';
  await save('running', { remainingSeconds: Math.ceil((deadline - Date.now()) / 1000), clockMocked: false, settingsChanged: false });
  console.log(JSON.stringify({ status: 'waiting', remainingSeconds: Math.ceil((deadline - Date.now()) / 1000), output }));
  while (Date.now() < deadline) {
    await new Promise(resolve => setTimeout(resolve, Math.min(30000, deadline - Date.now())));
    waitedSeconds = Math.round((Date.now() - started) / 1000);
    await save('running', { remainingSeconds: Math.max(0, Math.ceil((deadline - Date.now()) / 1000)), clockMocked: false, settingsChanged: false });
  }
  phase = 'expired-access-and-server-refresh';
  check(Date.now() >= a.initial.expires_at * 1000 && Date.now() >= b.initial.expires_at * 1000, 'both issued access tokens expired by actual wall clock');
  const refreshed = await a.context.get('/api/account/state');
  check(refreshed.status() === 200, 'application proxy refreshes naturally expired A session');
  check((await refreshed.json()).user.id === a.owner, 'refreshed state remains bound to A owner');
  const fresh = cookieSession((await a.context.storageState()).cookies);
  check(!!fresh && fresh.access_token !== a.initial.access_token && fresh.refresh_token !== a.initial.refresh_token && fresh.expires_at > a.initial.expires_at, 'response cookie contains rotated access and refresh tokens with a later expiry');
  const headers = refreshed.headers();
  check(headers['cache-control']?.includes('no-store') && headers.vary?.includes('Cookie'), 'refreshed private response remains uncacheable');
  const following = await a.context.get('/api/account/state');
  check(following.status() === 200 && (await following.json()).user.id === a.owner, 'following request succeeds with browser-style updated cookies');
  phase = 'expired-and-revoked-refresh';
  const denied = await b.context.get('/api/account/state');
  check(denied.status() === 401, 'naturally expired B session with revoked refresh grant is denied');
  const guest = await b.context.get('/api/account/bootstrap');
  check(guest.status() === 200 && (await guest.json()).authenticated === false, 'unrefreshable B returns normal guest bootstrap without private records');
  const logout = await a.context.post('/api/account/sign-out', { headers: { Origin: base }, data: {} });
  check(logout.status() === 200, 'refreshed A session signs out through application');
  check((await a.context.get('/api/account/state')).status() === 401, 'refreshed and then signed-out A loses private access');
  phase = 'complete';
  await save('passed', { clockMocked: false, settingsChanged: false, scope: 'Actual hosted Auth, real wall-clock JWT expiry and real local proxy/handlers; API cookie clients, not browser UI', assertions: checks.length });
  console.log(JSON.stringify({ status: 'passed', assertions: checks.length, waitedSeconds, output }));
} catch (error) {
  const failedCheck = error.safeCheck || 'Integration request failed; private diagnostics suppressed.';
  await save('failed', { failedCheck });
  console.log(JSON.stringify({ status: 'failed', phase, failedCheck }));
  process.exitCode = 1;
} finally {
  for (const context of contexts) await context.dispose();
  for (const client of clients) try { await client.auth.signOut({ scope: 'local' }); } catch { /* No private errors. */ }
}
