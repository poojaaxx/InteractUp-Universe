"use client";
import { broadcastSessionChange, clearAccountMemory } from "@/features/account/channel";
import { safeDestination } from "@/lib/security/redirect";
import { useActionState, useEffect, useId } from "react";
import Link from "next/link";
import { authenticate } from "./actions";
export type AuthMode = "sign-in" | "sign-up" | "forgot" | "reset";
export function AuthForm({ mode, next, configured }: { mode: AuthMode; next: string; configured: boolean }) {
  const [state, action, pending] = useActionState(authenticate, { message: "" });
  const feedbackId = useId();
  useEffect(()=>{if(!state.destination)return;clearAccountMemory();broadcastSessionChange();window.location.assign(new URL(safeDestination(state.destination),window.location.origin).href);},[state.destination]);
  const title = { "sign-in": "Sign in", "sign-up": "Create your account", forgot: "Send recovery instructions", reset: "Update password" }[mode];
  return <form action={action} className="account-form" aria-describedby={feedbackId}><input type="hidden" name="mode" value={mode}/><input type="hidden" name="next" value={next}/>
    {!configured && <p className="account-notice" role="status">Account services are not connected in this preview. Public signup is temporarily unavailable in this guest demonstration. These forms cannot create an account or send email yet. Guest discovery and local progress remain available.</p>}
    {mode !== "reset" && <label>Email address<input type="email" name="email" autoComplete="email" maxLength={254} required/></label>}
    {mode !== "forgot" && <><label>{mode === "reset" ? "New password" : "Password"}<input type="password" name="password" minLength={12} maxLength={128} autoComplete={mode === "sign-in" ? "current-password" : "new-password"} required aria-describedby="password-guidance"/></label><small id="password-guidance">12-128 characters. Use a unique password; never include it in a reflection or request.</small></>}
    {mode === "sign-up" && <label className="account-check"><input type="checkbox" name="acknowledged" required/><span>I understand this is Poojaa&apos;s independent competition prototype. I have read the <Link prefetch={false} href="/privacy">privacy information</Link>.</span></label>}
    <button className="account-primary" disabled={pending || !configured}>{pending ? "Please wait…" : title}</button><p id={feedbackId} role="status" className="account-form-status">{state.message}</p>
    <nav className="account-form-links" aria-label="Account options"><Link prefetch={false} href={`/sign-in?next=${encodeURIComponent(next)}`}>Sign in</Link><Link prefetch={false} href={`/sign-up?next=${encodeURIComponent(next)}`}>Create an account</Link><Link prefetch={false} href="/forgot-password">Forgot password?</Link><Link prefetch={false} href="/passport">Continue with local Passport</Link></nav>
  </form>;
}
