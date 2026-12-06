import Link from "next/link";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { safeDestination } from "@/lib/security/redirect";
import { AuthForm, type AuthMode } from "./auth-form";
import "@/app/account.css";
const copy = {
  "sign-in": ["YOUR NEXT CHAPTER", "Pick up", "your thread.", "Keep your growth connected across devices. Looking around needs no account."],
  "sign-up": ["A PLACE TO RETURN TO", "Small steps.", "A shared thread.", "Choose an account when you want to keep future actions across devices. Existing local notes stay local unless you explicitly import them."],
  forgot: ["FIND YOUR WAY BACK", "A fresh start.", "The same direction.", "Request recovery instructions. We do not confirm whether an address has an account."],
  reset: ["CONTINUE WITH CARE", "A new password.", "Your next move.", "Open a valid recovery link and choose a unique password. An expired session cannot change an account."],
};
export function AuthPage({ mode, next, notice }: { mode: AuthMode; next?: string; notice?: string }) {
  const text = copy[mode]; return <main data-surface="light" id="main-content" tabIndex={-1} className="account-surface"><div className="container"><nav className="account-breadcrumb"><Link prefetch={false} href="/">Home</Link><span>/ Account access</span></nav><div className="auth-composition"><header><p className="section-kicker">{text[0]}</p><h1>{text[1]}<br/><em>{text[2]}</em></h1><p>{text[3]}</p><svg className="account-thread" aria-hidden="true" viewBox="0 0 400 120"><path d="M0 85C100 135 80-35 200 35S290 145 400 20" fill="none" stroke="currentColor" strokeWidth="18"/></svg><p className="account-disclosure">An independent redesign prototype. An account is not InteractUp membership, programme admission or a qualification.</p></header><div>{notice&&<p className="account-notice" role="status">{notice}</p>}<AuthForm mode={mode} next={safeDestination(next)} configured={!!getSupabaseConfig()}/></div></div></div></main>;
}
