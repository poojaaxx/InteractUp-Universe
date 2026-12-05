import { spawnSync } from 'node:child_process';
const env = { ...process.env, NEXT_PUBLIC_SUPABASE_URL: '', NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: '', SITE_URL: 'http://127.0.0.1:3100' };
const probe = spawnSync(process.execPath, ['-e', "console.log(JSON.stringify({urlSuppressed:process.env.NEXT_PUBLIC_SUPABASE_URL==='',keySuppressed:process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY===''}))"], { env, encoding: 'utf8' });
process.stdout.write(probe.stdout);
if (probe.status !== 0)
    process.exit(probe.status || 1);
for (const args of [['node_modules/next/dist/bin/next', 'build'], ['node_modules/@playwright/test/cli.js', 'test']]) {
    const result = spawnSync(process.execPath, args, { env, stdio: 'inherit', windowsHide: true });
    if (result.status !== 0)
        process.exit(result.status || 1);
}
