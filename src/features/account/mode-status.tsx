"use client";
import Link from "next/link";
import { useAccountMode } from "./channel";
export function AccountModeStatus() { const state = useAccountMode(); return <aside className="growth-storage-note" aria-label="Storage mode"><strong>{state.mode === "account" ? "ACCOUNT MODE" : state.mode === "loading" ? "CHECKING ACCOUNT" : state.mode === "expired" ? "SESSION EXPIRED" : "GUEST / LOCAL MODE"}</strong><p role="status">{state.message || "Progress stays in this browser. You can explore without signing in."}</p><Link href={state.mode === "account" ? "/account" : "/sign-in?next=/passport"}>{state.mode === "account" ? "Manage account, import and synchronization" : "Explore account access"}</Link></aside>; }
export function AccountNavLink({ onClick }: { onClick?: () => void }) { const state = useAccountMode(); return <Link prefetch={false} href={state.mode === "account" ? "/account" : "/sign-in"} onClick={onClick}>{state.mode === "account" ? "Your account" : "Sign in"}</Link>; }
