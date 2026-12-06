import { test, expect } from "@playwright/test";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const moduleUrl = pathToFileURL(resolve("src/lib/security/site-origin.ts")).href;
const script = `import { siteOrigin } from ${JSON.stringify(moduleUrl)}; try { console.log(siteOrigin()); } catch { process.exitCode = 1; }`;

for (const origin of ["", "http://127.0.0.1:3000", "https://localhost", "https://127.0.0.1", "http://release.example.invalid", "https://release.example.invalid/auth/callback"]) {
  test(`Vercel rejects missing, local or non-origin SITE_URL: ${origin || "unset"}`, () => {
    const result = spawnSync(process.execPath, ["--conditions=react-server", "--input-type=module", "-e", script], {
      env: { ...process.env, VERCEL: "1", SITE_URL: origin }, encoding: "utf8", windowsHide: true,
    });
    expect(result.status).toBe(1);
    expect(result.stdout).toBe("");
  });
}

test("Vercel uses an explicit HTTPS origin and local credential-free use keeps its default", () => {
  for (const [hosted, origin, expected] of [["1", "https://release.example.invalid", "https://release.example.invalid"], ["", "", "http://127.0.0.1:3000"]]) {
    const result = spawnSync(process.execPath, ["--conditions=react-server", "--input-type=module", "-e", script], {
      env: { ...process.env, VERCEL: hosted, SITE_URL: origin }, encoding: "utf8", windowsHide: true,
    });
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe(expected);
  }
});
