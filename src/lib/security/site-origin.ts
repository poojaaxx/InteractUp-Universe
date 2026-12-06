import "server-only";

export function siteOrigin() {
  const hosted = process.env.VERCEL === "1";
  if (hosted && !process.env.SITE_URL) throw new Error("Set SITE_URL to the approved HTTPS deployment origin before building on Vercel.");
  const url = new URL(process.env.SITE_URL || "http://127.0.0.1:3000");
  if (hosted && (url.protocol !== "https:" || ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))) throw new Error("Vercel requires an approved public HTTPS application origin.");
  if (url.username || url.password || url.search || url.hash || url.pathname !== "/" || (url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname)))) throw new Error("Invalid application origin configuration.");
  return url.origin;
}
