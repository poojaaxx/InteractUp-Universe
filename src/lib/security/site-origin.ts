import "server-only";

export function siteOrigin() {
  const url = new URL(process.env.SITE_URL || "http://127.0.0.1:3000");
  if (url.username || url.password || url.search || url.hash || url.pathname !== "/" || (url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname)))) throw new Error("Invalid application origin configuration.");
  return url.origin;
}
