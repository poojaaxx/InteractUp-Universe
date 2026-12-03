import fs from "node:fs/promises";
import path from "node:path";
import { chromium, expect } from "@playwright/test";

const reviewURL = process.env.REVIEW_URL || "http://127.0.0.1:3000";
const performanceURL = process.env.PERFORMANCE_URL || "http://127.0.0.1:3100";
for (const value of [reviewURL, performanceURL]) {
  if (!["localhost", "127.0.0.1"].includes(new URL(value).hostname)) throw new Error("Use local review servers only.");
}
const output = path.resolve(process.env.REVIEW_OUTPUT || "test-results/phase-4a");
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
const errors = [];

function watchErrors(page) {
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
}

async function settle(page, interactive) {
  await page.evaluate(() => document.fonts.ready);
  if (interactive) await expect(page.locator(".weave-stage")).toHaveAttribute("data-scene-state", "interactive", { timeout: 30_000 });
  await page.mouse.move(0, 0);
  await page.waitForTimeout(1000);
  if (interactive) {
    await expect.poll(async () => {
      const frames = await page.locator("canvas").getAttribute("data-frames");
      await page.waitForTimeout(400);
      return frames === await page.locator("canvas").getAttribute("data-frames");
    }, { timeout: 8000, message: "scene reaches rest after finite transitions" }).toBe(true);
  }
}

async function measure(reducedMotion) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: reducedMotion ? "reduce" : "no-preference" });
  const page = await context.newPage();
  watchErrors(page);
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  await page.addInitScript(() => {
    window.__heroMeasurements = { lcp: 0, cls: 0, sceneReady: null, shifts: [] };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.__heroMeasurements.lcp = entry.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) {
        window.__heroMeasurements.cls += entry.value;
        window.__heroMeasurements.shifts.push({ value: entry.value, time: entry.startTime, sources: entry.sources.map(source => ({ node: `${source.node?.nodeName}.${source.node?.className || ''}`, previous: source.previousRect.toJSON(), current: source.currentRect.toJSON() })) });
      }
    }).observe({ type: "layout-shift", buffered: true });
    const observer = new MutationObserver(() => {
      if (document.querySelector('.weave-stage[data-scene-state="interactive"]')) {
        window.__heroMeasurements.sceneReady = performance.now();
        observer.disconnect();
      }
    });
    document.addEventListener("DOMContentLoaded", () => observer.observe(document.documentElement, { subtree: true, attributes: true, childList: true }));
  });
  await page.goto(performanceURL, { waitUntil: "networkidle" });
  await settle(page, !reducedMotion);
  const result = await page.evaluate(() => {
    const navigation = performance.getEntriesByType("navigation")[0];
    const canvas = document.querySelector("canvas");
    const gl = canvas?.getContext("webgl2");
    const debug = gl?.getExtension("WEBGL_debug_renderer_info");
    return {
      ...window.__heroMeasurements,
      domContentLoaded: navigation.domContentLoadedEventEnd,
      documentEncodedBytes: navigation.encodedBodySize,
      posterMarkupBytes: new TextEncoder().encode(document.querySelector('.weave-poster')?.outerHTML || '').length,
      resources: performance.getEntriesByType("resource").map((entry) => ({ name: new URL(entry.name).pathname, encodedBytes: entry.encodedBodySize, decodedBytes: entry.decodedBodySize })),
      renderer: canvas ? { trianglesIncludingShadowPass: Number(canvas.dataset.triangles), drawCallsIncludingShadowPass: Number(canvas.dataset.drawCalls), frames: Number(canvas.dataset.frames), dpr: canvas.width / canvas.getBoundingClientRect().width, device: debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : "not exposed" } : null,
    };
  });
  if (!reducedMotion) {
    const before = await page.locator("canvas").getAttribute("data-frames");
    await page.waitForTimeout(500);
    result.idleFrameCountStable = before === await page.locator("canvas").getAttribute("data-frames");
  }
  await context.close();
  return result;
}

try {
  const measurements = [];
  for (let run = 1; run <= 3; run++) {
    const baseline = await measure(true);
    const interactive = await measure(false);
    const baselinePaths = new Set(baseline.resources.map((resource) => resource.name));
    const sceneResources = interactive.resources.filter((resource) => !baselinePaths.has(resource.name));
    const result = {
      run, baseline, interactive,
      criticalJSBytes: baseline.resources.filter((resource) => resource.name.endsWith(".js")).reduce((sum, resource) => sum + resource.encodedBytes, 0),
      deferredSceneEncodedBytes: sceneResources.reduce((sum, resource) => sum + resource.encodedBytes, 0),
      deferredSceneResources: sceneResources,
    };
    measurements.push(result);
    console.log(JSON.stringify({ run, criticalJSBytes: result.criticalJSBytes, deferredSceneEncodedBytes: result.deferredSceneEncodedBytes, lcp: interactive.lcp, cls: interactive.cls, renderer: interactive.renderer, idle: interactive.idleFrameCountStable }));
  }
  await fs.writeFile(path.join(output, "performance.json"), JSON.stringify({ environment: "Local production server, cold HTTP cache, unthrottled desktop Chromium, DPR 2 capped by app, SwiftShader software GPU; lab evidence, not field data", measurements }, null, 2));

  if (process.env.PERFORMANCE_ONLY !== "1") {
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    const mobile = width < 768;
    const context = await browser.newContext({ viewport: { width, height: width === 1920 ? 1080 : 900 }, isMobile: mobile, hasTouch: mobile });
    const page = await context.newPage();
    watchErrors(page);
    await page.goto(reviewURL, { waitUntil: "networkidle" });
    await settle(page, width >= 1100);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow at ${width}px`).toBe(true);
    await page.screenshot({ path: path.join(output, `hero-${width}.png`), fullPage: true });
    if (width === 1440) {
      for (const [id, title] of [["confidence", "Build confidence"], ["connections", "Find connections"], ["ideas", "Bring ideas to life"]]) {
        await page.locator('#goals').getByText(title, { exact: true }).click();
        await settle(page, true);
        await page.screenshot({ path: path.join(output, `goal-${id}.png`), fullPage: true });
      }
    }
    if (width === 390) {
      await page.getByRole("button", { name: "Open navigation" }).click();
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(output, "mobile-navigation.png") });
    }
    await context.close();
  }

  for (const mode of ["reduced-motion", "webgl-unavailable"]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: mode === "reduced-motion" ? "reduce" : "no-preference" });
    if (mode === "webgl-unavailable") await context.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = new Proxy(HTMLCanvasElement.prototype.getContext, {
        apply(target, receiver, args) { return String(args[0]).startsWith("webgl") ? null : Reflect.apply(target, receiver, args); },
      });
    });
    const page = await context.newPage();
    watchErrors(page);
    await page.goto(reviewURL, { waitUntil: "networkidle" });
    await settle(page, false);
    await expect(page.locator("canvas")).toHaveCount(0);
    await page.screenshot({ path: path.join(output, `${mode}.png`), fullPage: true });
    await context.close();
  }
  }
  expect(errors, "browser page/console errors").toEqual([]);
  console.log(`Saved review evidence to ${output}; browser errors: 0.`);
} finally {
  await browser.close();
}
