"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode, type MouseEventHandler } from "react";
import { readPreferences, subscribePreferences } from "@/features/discovery/preferences";

export function journeyHref(path: string, hash = "") {
  if (typeof window === "undefined") return path + (hash ? `#${hash}` : "");
  const prefs = readPreferences();
  const params = new URLSearchParams({ goal: prefs.goal, audience: prefs.audience, filter: prefs.filter, initiative: prefs.initiative || "none" });
  const current = new URLSearchParams(window.location.search);
  for (const key of ["q", "type", "view"]) if (current.has(key)) params.set(key, current.get(key)!.slice(0,80));
  return `${path}?${params}${hash ? `#${hash}` : ""}`;
}
export function ContextLink({ href, hash, className, children, label, onClick }: { href: string; hash?: string; className?: string; children: ReactNode; label?: string; onClick?: MouseEventHandler<HTMLAnchorElement> }) {
  const path = usePathname();
  const target = useSyncExternalStore(subscribePreferences, () => journeyHref(href, hash), () => href + (hash ? `#${hash}` : ""));
  return <Link prefetch={false} href={target} className={className} aria-label={label} onClick={onClick} aria-current={path === href && !hash ? "page" : undefined}>{children}</Link>;
}
