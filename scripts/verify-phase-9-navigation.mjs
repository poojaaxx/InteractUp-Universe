// Opt-in real configured-preview checks. Dedicated synthetic credentials only.
// No trace, storage snapshot, private field capture or raw error output.
import fs from 'node:fs/promises';
import { chromium, expect } from '@playwright/test';
process.loadEnvFile('.env.local');
process.loadEnvFile('.env.test.local');
await fs.mkdir('tmp/phase-9', { recursive: true });
const base = 'http://127.0.0.1:3000', checks = [];
let phase = 'initial-mode', context;
const browser = await chromium.launch({ channel: 'chrome' });
function check(value, label) { if (!value) throw new Error(label); checks.push(label); }
async function signIn(page, label) {
  await page.goto(base + '/sign-in?next=/account');
  await page.getByLabel('Email address', { exact: true }).fill(process.env[`PHASE8_TEST_${label}_EMAIL`]);
  await page.getByLabel('Password', { exact: true }).fill(process.env[`PHASE8_TEST_${label}_PASSWORD`]);
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.waitForURL('**/account');
  await page.getByRole('button', { name: 'Sign out of this browser', exact: true }).waitFor();
}
try {
  context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  context.setDefaultTimeout(15000);
  const page = await context.newPage();
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route('**/api/account/bootstrap', async route => { await gate; await route.continue(); });
  await page.goto(base + '/constellation?initiative=fluency');
  const save = page.locator('#initiative-detail').getByRole('button', { name: 'Save opportunity', exact: true });
  await expect(save).toBeDisabled(); check(true, 'save waits while actual bootstrap response is delayed');
  await expect(page.getByRole('button', { name: 'Mark information reviewed', exact: true })).toBeDisabled();
  check(true, 'review acknowledgement also waits for storage mode');
  await page.getByRole('button', { name: 'Account options', exact: true }).click();
  await expect(page.locator('.account-navigation-panel')).toContainText('Checking your account');
  check(true, 'open account panel accurately discloses unresolved mode');
  release(); await page.unrouteAll({ behavior: 'wait' });
  await expect(save).toBeEnabled();
  await page.keyboard.press('Escape'); await save.click();
  await page.goto(base + '/passport'); await expect(page.locator('.growth-saved li')).toHaveCount(1);
  check(true, 'first deliberate save persists after mode resolution and navigation');
  await page.goto(base + '/participate?kind=participation&initiative=fluency');
  await expect(page.getByLabel('Contact name', { exact: true })).toBeDisabled();
  check(true, 'request fields wait for a verified signed-in identity');
  phase = 'authenticated-navigation'; await signIn(page, 'A');
  let releaseRequest;
  const requestGate = new Promise(resolve => { releaseRequest = resolve; });
  await page.route('**/api/account/bootstrap', async route => { await requestGate; await route.continue(); });
  await page.goto(base + '/participate?kind=participation&initiative=fluency');
  const contact = page.getByLabel('Contact name', { exact: true });
  await expect(contact).toBeDisabled(); check(true, 'authenticated form cannot accept a draft during identity hydration');
  releaseRequest(); await page.unrouteAll({ behavior: 'wait' });
  await expect(contact).toBeEnabled(); await contact.fill('Synthetic unsent draft');
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await expect(contact).toHaveValue('Synthetic unsent draft');
  check(true, 'ready request draft remains available during same-owner refresh');
  await page.goto(base + '/'); await page.getByRole('button', { name: 'Account options', exact: true }).click();
  const nav = page.getByRole('navigation', { name: 'Account options', exact: true });
  await expect(nav.getByRole('link', { name: 'My account', exact: true })).toBeVisible();
  check(!(await page.locator('.site-header').textContent()).includes(process.env.PHASE8_TEST_A_EMAIL), 'navigation does not reveal authenticated email');
  await nav.getByRole('link', { name: 'Saved opportunities', exact: true }).click();
  await expect(page.locator('#saved-opportunities')).toBeInViewport(); check(true, 'saved destination reaches actual section');
  await page.getByRole('button', { name: 'Account options', exact: true }).click();
  await nav.getByRole('link', { name: 'My requests', exact: true }).click();
  await expect(page.locator('#requests')).toBeInViewport(); check(true, 'requests destination waits for authenticated section');
  phase = 'unconfirmed-signout';
  await page.getByRole('button', { name: 'Account options', exact: true }).click();
  await page.route('**/api/account/sign-out', route => route.abort());
  await nav.getByRole('button', { name: 'Sign out', exact: true }).click();
  await expect(page.locator('.account-navigation-panel [role=alert]')).toContainText('could not be confirmed');
  check((await context.request.get(base + '/api/account/state')).status() === 200, 'aborted sign-out does not claim success or clear a valid session');
  await page.unrouteAll({ behavior: 'wait' });
  await nav.getByRole('button', { name: 'Sign out', exact: true }).click();
  await page.waitForURL('**/sign-in?signedOut=1');
  check((await context.request.get(base + '/api/account/state')).status() === 401, 'successful global-control sign-out removes private access');
  phase = 'missing-session-ui'; await signIn(page, 'B'); await page.goto(base + '/passport');
  await expect(page.getByRole('complementary', { name: 'Storage mode' })).toContainText('ACCOUNT MODE');
  await context.clearCookies(); await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await expect(page.getByRole('complementary', { name: 'Storage mode' })).toContainText('SESSION EXPIRED');
  await page.getByRole('button', { name: 'Account options', exact: true }).click();
  await expect(nav.getByRole('link', { name: 'Sign in', exact: true })).toBeVisible();
  check(true, 'real missing session removes account choices and offers sign-in again');
  check(!(await page.locator('main').textContent()).includes(process.env.PHASE8_TEST_B_EMAIL), 'private identity is absent after session loss');
  await fs.writeFile('tmp/phase-9/navigation-results.json', JSON.stringify({ status: 'passed', assertions: checks.length, checks, scope: 'Actual configured browser/API. Bootstrap delay and sign-out network abort preserve real response data; cookie removal tests session loss, not natural expiry.' }, null, 2));
  console.log(JSON.stringify({ status: 'passed', assertions: checks.length }));
} catch {
  await fs.writeFile('tmp/phase-9/navigation-results.json', JSON.stringify({ status: 'failed', phase, checks }, null, 2));
  console.log(JSON.stringify({ status: 'failed', phase })); process.exitCode = 1;
} finally { await context?.close(); await browser.close(); }
