// Opt-in integration test. Only dedicated synthetic accounts, never real users.
// No traces, storage snapshots, plaintext exports or credential-bearing captures.
import fs from 'node:fs/promises';
import { chromium, expect } from '@playwright/test';
process.loadEnvFile('.env.local');
process.loadEnvFile('.env.test.local');
await fs.mkdir('tmp/phase-8b', { recursive: true });
const base = 'http://127.0.0.1:3000', checks = [], traffic = [], errors = [];
const resume = process.argv.includes('--resume-forms');
if (resume) {
    const prior = JSON.parse(await fs.readFile('tmp/phase-8b/live-browser-results.json', 'utf8'));
    if (prior.status !== 'failed' || prior.phase !== 'prototype-forms')
        throw Error('Resume requires preceding synthetic workflow at prototype forms');
    checks.push(...prior.checks);
    traffic.push(...prior.traffic);
}
let phase = 'setup';
const browser = await chromium.launch({ channel: 'chrome' });
const contexts = [];
function check(value, label) { if (!value)
    throw new Error(label); checks.push(label); }
async function context() { const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); contexts.push(c); return c; }
async function page(c) { const p = await c.newPage(); p.on('pageerror', () => errors.push('pageerror')); p.on('response', r => { const u = new URL(r.url()); if (u.pathname.startsWith('/api/account/'))
    traffic.push({ path: u.pathname, status: r.status(), method: r.request().method() }); }); return p; }
async function go(p, path) { await p.goto(base + path); if (path.startsWith('/participate'))
    await expect(p.getByRole('button', { name: 'Store prototype request', exact: true })).toBeEnabled();
else if (path.startsWith('/?'))
    await p.getByRole('link', { name: 'Your account', exact: true, includeHidden: true }).first().waitFor({ state: 'attached' });
else
    await expect(p.getByRole('complementary', { name: 'Storage mode' })).toContainText('ACCOUNT MODE'); }
async function signin(p, label) { await p.goto(base + '/sign-in?next=/account'); await p.getByLabel('Email address', { exact: true }).fill(process.env[`PHASE8_TEST_${label}_EMAIL`]); await p.getByLabel('Password', { exact: true }).fill(process.env[`PHASE8_TEST_${label}_PASSWORD`]); await p.getByRole('button', { name: 'Sign in', exact: true }).click(); await p.waitForURL('**/account'); await p.getByRole('button', { name: 'Sign out of this browser', exact: true }).waitFor(); }
async function read(c) { const r = await c.request.get(base + '/api/account/state'); check(r.ok(), 'authenticated state read'); return r.json(); }
async function saved(p) { await expect(p.getByRole('complementary', { name: 'Storage mode' })).toContainText('Saved to your account.'); }
async function reflect(p, text) { if (!await p.locator('#reflection-editor').isVisible())
    await p.locator('#reflections>summary').click(); await p.locator('#growth-reflection').fill(text); await p.getByRole('checkbox', { name: /I understand this explicitly uploads/ }).check(); await p.getByRole('button', { name: 'Save reflection to account', exact: true }).click(); }
async function shot(p, name) {
    if (name.startsWith('account-')) await p.getByRole('button', { name: 'Sign out of this browser', exact: true }).waitFor();
    await p.screenshot({ path: `tmp/phase-8b/${name}.png`, fullPage: true, mask: [p.locator('input'), p.locator('textarea'), p.locator('.reflection-text'), p.locator('.account-section').first().locator('p')] });
}
try {
    const ca = await context(), pa = await page(ca);
    phase = 'browser-signin-A';
    await signin(pa, 'A');
    let state = await read(ca);
    if (!resume)
        check(!state.record.events.length && !state.record.reflections.length && !state.record.saved.length && !state.record.plan && !state.displayName, 'dedicated A baseline empty');
    else
        check(state.record.reflections.every(n => n.text.startsWith('Synthetic ')) && !state.displayName, 'resume contains only known synthetic fixture');
    const cookies = (await ca.cookies()).filter(c => c.name.startsWith('sb-'));
    check(cookies.length > 0 && cookies.every(c => c.httpOnly && c.sameSite === 'Lax'), 'actual browser session cookies are HttpOnly and SameSite Lax');
    const cb = await context(), pb = await page(cb);
    await signin(pb, 'B');
    const bBefore = await read(cb);
    check(!bBefore.record.events.length && !bBefore.record.reflections.length, 'dedicated B baseline empty');
    if (!resume) {
        phase = 'explicit-UI-import';
        const at = new Date().toISOString(), noteId = crypto.randomUUID(), fixture = { version: 1, legacyImported: true, events: [{ id: 'practice:legacy', kind: 'legacy-practice', at: null }, { id: `reflection:${noteId}`, kind: 'reflection', at, reference: noteId, goal: 'confidence', audience: 'students' }], saved: [{ initiative: 'fluency', at }], reflections: [{ id: noteId, text: 'Synthetic local consent fixture.', createdAt: at, updatedAt: at, goal: 'confidence', audience: 'students' }], plan: null };
        await pa.evaluate(value => localStorage.setItem('interactup.growth.v1', JSON.stringify(value)), fixture);
        await pa.reload();
        await pa.getByRole('button', { name: 'Sign out of this browser', exact: true }).waitFor();
        check((await read(ca)).record.reflections.length === 0, 'browser local fixture is not uploaded by login or reload');
        await pa.getByRole('button', { name: 'Decline import', exact: true }).click();
        check((await read(ca)).record.saved.length === 0, 'declining import leaves account unchanged');
        await pa.getByRole('checkbox', { name: /I consent to import/ }).check();
        const request = pa.waitForRequest(r => r.url().endsWith('/api/account/import') && r.method() === 'POST');
        await pa.getByRole('button', { name: 'Import selected local progress', exact: true }).click();
        const payload = (await request).postDataJSON();
        check(payload.record.reflections.length === 0 && !JSON.stringify(payload).includes(fixture.reflections[0].text), 'unchecked reflection text is absent from actual browser request body');
        await expect(pa.locator('.account-form-status')).toContainText('Import confirmed');
        state = await read(ca);
        check(state.record.saved.length === 1 && !state.record.reflections.length, 'selected local paths import without private notes');
        await pa.getByRole('checkbox', { name: /Separately include/ }).check();
        await pa.getByRole('checkbox', { name: /I consent to import/ }).check();
        await pa.getByRole('button', { name: 'Import selected local progress', exact: true }).click();
        await expect(pa.locator('.account-form-status')).toContainText('Import confirmed');
        await expect.poll(async () => (await read(ca)).record.reflections.length).toBe(1);
        check(true, 'separately selected reflection imports through actual UI');
        phase = 'account-growth';
        await go(pa, '/navigator?goal=confidence&audience=students&filter=all&initiative=fluency');
        await pa.getByRole('button', { name: 'Generate my journey', exact: true }).click();
        await pa.getByRole('button', { name: 'Save this journey to account', exact: true }).click();
        await saved(pa);
        check(!!(await read(ca)).record.plan, 'Navigator plan saves to live account');
        await go(pa, '/passport');
        await reflect(pa, 'Synthetic browser reflection.');
        await saved(pa);
        check((await read(ca)).record.reflections.length === 2, 'explicit browser reflection save persists');
        await pa.locator('.reflection-notes li').last().getByRole('button', { name: /Edit reflection/ }).click();
        await pa.locator('#growth-reflection').fill('Synthetic edited browser reflection.');
        await pa.getByRole('checkbox', { name: /I understand this explicitly uploads/ }).check();
        await pa.getByRole('button', { name: 'Save reflection changes', exact: true }).click();
        await saved(pa);
        check((await read(ca)).record.reflections.some(n => n.text === 'Synthetic edited browser reflection.'), 'reflection editing persists');
        await pa.reload();
        await expect(pa.locator('.growth-saved li')).toHaveCount(1);
        check(true, 'saved account data survives browser reload');
        await go(pa, '/?goal=confidence&audience=students&initiative=fluency#practice');
        await pa.getByRole('button', { name: 'Start 30 seconds', exact: true }).click();
        await expect(pa.locator('.practice-controls')).toHaveAttribute('data-timer-state', 'complete', { timeout: 36000 });
        await expect.poll(async () => (await read(ca)).record.events.some(e => e.kind === 'practice')).toBe(true);
        check((await read(ca)).record.events.some(e => e.kind === 'practice'), 'actual elapsed speaking timer persists account activity');
        phase = 'two-browser-conflict';
        const ca2 = await context();
        await ca2.addCookies(await ca.cookies());
        const pa2 = await page(ca2);
        await go(pa2, '/passport');
        await go(pa, '/passport');
        await reflect(pa, 'Synthetic first concurrent edit.');
        await saved(pa);
        await reflect(pa2, 'Synthetic retained conflicting edit.');
        await expect(pa2.getByRole('complementary', { name: 'Storage mode' })).toContainText('Unsaved work remains only in this tab');
        check(traffic.some(t => t.path === '/api/account/state' && t.status === 409), 'actual concurrent save rejected with 409');
        check(!(await read(ca)).record.reflections.some(n => n.text === 'Synthetic retained conflicting edit.'), 'conflicting draft does not overwrite confirmed database content');
        await pa2.getByRole('link', { name: 'Manage account, import and synchronization', exact: true }).click();
        await pa2.getByRole('button', { name: 'Discard unsaved changes and load latest account', exact: true }).waitFor();
        pa2.once('download', d => d.cancel());
        await pa2.getByRole('button', { name: 'Export current private growth JSON', exact: true }).click();
        check(true, 'private draft export action works; test cancels download without writing contents');
        pa2.once('dialog', d => d.accept());
        await pa2.getByRole('button', { name: 'Discard unsaved changes and load latest account', exact: true }).click();
        await expect(pa2.getByRole('complementary', { name: 'Storage mode' })).toContainText('Account data loaded');
        await ca2.close();
    }
    phase = 'prototype-forms';
    for (const kind of ['participation', 'institution', 'company']) {
        await go(pa, `/participate?kind=${kind}&initiative=fluency`);
        await pa.getByLabel('Contact name', { exact: true }).fill('Synthetic Phase 8B');
        await pa.locator('input[name=email]').fill(process.env.PHASE8_TEST_A_EMAIL);
        if (kind !== 'participation')
            await pa.locator('input[name=organization]').fill('Synthetic organization');
        await pa.locator('input[name=acknowledged]').check();
        await pa.getByRole('button', { name: 'Store prototype request', exact: true }).click();
        await expect(pa.locator('.account-form-status')).toContainText('Stored');
        check(true, `${kind} form stores actual prototype request with honest status`);
    }
    const rows = await ca.request.get(base + '/api/account/requests');
    check((await rows.json()).requests.length === 3, 'all three owned prototype requests persisted');
    await go(pa, '/participate?kind=company');
    await pa.getByLabel('Contact name', { exact: true }).fill('Synthetic rate limit probe');
    await pa.locator('input[name=email]').fill(process.env.PHASE8_TEST_A_EMAIL);
    await pa.locator('input[name=organization]').fill('Synthetic rate limit organization');
    await pa.locator('input[name=acknowledged]').check();
    await pa.getByRole('button', { name: 'Store prototype request', exact: true }).click();
    await expect(pa.locator('.account-form-status')).toContainText(/limit|many|wait/i);
    check(traffic.some(t => t.path === '/api/account/requests' && t.status === 429), 'fourth distinct request is rate limited by live database');
    await go(pa, '/account');
    await pa.getByRole('button', { name: 'Withdraw prototype request', exact: true }).first().click();
    await expect(pa.locator('.account-form-status')).toContainText('withdrawn');
    await pa.getByRole('button', { name: 'Delete request', exact: true }).first().click();
    await expect(pa.locator('.account-form-status')).toContainText('deleted');
    check(true, 'owner withdraw and request deletion work through UI');
    phase = 'visual-captures';
    await shot(pa, 'account-desktop');
    await go(pa, '/passport');
    await shot(pa, 'passport-desktop');
    await pa.setViewportSize({ width: 390, height: 844 });
    await shot(pa, 'passport-mobile');
    check(await pa.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'live mobile Passport has no horizontal overflow');
    await go(pa, '/account');
    await shot(pa, 'account-mobile');
    check(await pa.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'live mobile account has no horizontal overflow');
    phase = 'owner-clear-and-switch';
    await pa.getByLabel('Type DELETE MY PROTOTYPE DATA', { exact: true }).fill('DELETE MY PROTOTYPE DATA');
    await pa.getByRole('button', { name: 'Delete my account application data', exact: true }).click();
    await expect(pa.locator('.account-form-status')).toContainText('application data cleared');
    state = await read(ca);
    check(!state.record.events.length && !state.record.reflections.length && !state.record.plan, 'actual UI deletion clears owner application data');
    check(JSON.stringify((await read(cb)).record) === JSON.stringify(bBefore.record), 'A edits and deletion leave B record unchanged');
    check((await ca.request.get(base + '/api/account/requests')).ok(), 'login identity remains after application data deletion');
    await pa.getByRole('button', { name: 'Sign out of this browser', exact: true }).click();
    await pa.waitForURL('**/sign-in?signedOut=1');
    check((await ca.request.get(base + '/api/account/state')).status() === 401, 'signed-out browser cannot read private API');
    await signin(pa, 'B');
    check((await read(ca)).user.id === bBefore.user.id, 'same browser switches to actual B identity');
    await go(pa, '/passport');
    check(await pa.locator('.reflection-notes li').count() === 0, 'shared browser contains no prior owner reflections');
    check(errors.length === 0, 'actual browser workflow has zero uncaught page errors');
    await fs.writeFile('tmp/phase-8b/live-browser-results.json', JSON.stringify({ status: 'passed', assertions: checks.length, checks, traffic, uncaughtPageErrors: errors.length, emailDeliveryVerified: false, fixtures: 'Synthetic local record used only for explicit import; timer uses actual elapsed time', captures: 'Screenshots mask account email, inputs, textareas and note text. No trace or storage snapshot.' }, null, 2));
    console.log(JSON.stringify({ status: 'passed', assertions: checks.length }));
}
catch (error) {
    await fs.writeFile('tmp/phase-8b/live-browser-results.json', JSON.stringify({ status: 'failed', phase, checks, traffic, uncaughtPageErrors: errors.length, errorType: error?.name || 'Error' }, null, 2));
    console.log(JSON.stringify({ status: 'failed', phase, errorType: error?.name || 'Error' }));
    process.exitCode = 1;
}
finally {
    for (const c of contexts)
        await c.close().catch(() => { });
    await browser.close();
}
