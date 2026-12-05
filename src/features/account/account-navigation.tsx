"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, UserRound } from "lucide-react";
import { accountSnapshot, broadcastSessionChange, clearAccountMemory, useAccountMode } from "./channel";

export function AccountNavigation() {
  const account = useAccountMode();
  const [open, setOpen] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState("");
  const root = useRef<HTMLDivElement>(null), trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault(); setOpen(false); trigger.current?.focus();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", dismiss);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", dismiss); };
  }, [open]);
  function finishSignOut() {
    clearAccountMemory(); broadcastSessionChange();
    window.location.assign(new URL("/sign-in?signedOut=1", window.location.origin).href);
  }
  async function signOut() {
    if (accountSnapshot().pending && !window.confirm("Unsaved account changes in this tab may be lost. Sign out anyway?")) return;
    setBusy(true); setError("");
    try {
      const { accountFetch } = await import("./sync");
      await accountFetch("sign-out", {}, "POST");
      finishSignOut();
    } catch {
      setError("Sign-out could not be confirmed. Please try again."); setBusy(false);
    }
  }
  const close = () => setOpen(false);
  return <div className="account-navigation" ref={root}
    onBlur={event => { if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) close(); }}>
    <button ref={trigger} className="account-navigation-trigger" type="button" aria-label="Account options" aria-expanded={open} aria-controls={panelId}
      onClick={() => { setError(""); setOpen(value => !value); }}>
      <UserRound size={18} aria-hidden="true"/><span>Account</span><ChevronDown size={13} aria-hidden="true"/>
      {account.mode === "account" && <span className="account-navigation-indicator" aria-hidden="true"/>}
    </button>
    {open && <div className="account-navigation-panel" id={panelId}>
      <p className="account-navigation-eyebrow">{account.mode === "account" ? "YOUR NEXT CHAPTER" : "EXPLORE AT YOUR PACE"}</p>
      {account.mode === "loading" && <p role="status" className="account-navigation-note">Checking your account… You can keep exploring.</p>}
      {account.mode === "expired" && <p role="status" className="account-navigation-note">Your session has ended. Sign in again to return to your saved progress.</p>}
      <nav aria-label="Account options">
        {account.mode === "account" ? <>
          <Link prefetch={false} href="/account" onClick={close}>My account</Link>
          <Link prefetch={false} href="/passport" onClick={close}>Growth Passport</Link>
          <Link prefetch={false} href="/passport#saved-opportunities" onClick={close}>Saved opportunities</Link>
          <Link prefetch={false} href="/account#requests" onClick={close}>My requests</Link>
          <button type="button" disabled={busy} onClick={() => void signOut()}>{busy ? "Signing out…" : "Sign out"}</button>
        </> : <>
          {account.mode !== "loading" && <><Link prefetch={false} href="/sign-in?next=/account" onClick={close}>Sign in</Link><Link prefetch={false} href="/sign-up?next=/account" onClick={close}>Create account</Link></>}
          <Link prefetch={false} href="/constellation" onClick={close}>Continue exploring as a guest</Link>
        </>}
      </nav>
      {error && <p role="alert" className="account-navigation-note">{error}</p>}
    </div>}
  </div>;
}
