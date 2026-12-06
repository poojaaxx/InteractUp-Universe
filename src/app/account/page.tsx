import type { Metadata } from "next";
import Link from "next/link";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { AccountExperience } from "@/features/account/account-experience";
import "../account.css";
export const metadata:Metadata={title:"Your account | InteractUp Universe"};
export default function AccountPage(){return <main data-surface="light" id="main-content" tabIndex={-1} className="account-surface"><div className="container"><nav className="account-breadcrumb"><Link prefetch={false} href="/">Home</Link><span>/ Your account</span></nav><header className="account-opening"><p className="section-kicker">KEEP YOUR THREAD CONNECTED</p><h1>A place to return to.</h1><p>Keep your progress connected. Explore freely, with or without an account.</p></header><AccountExperience configured={!!getSupabaseConfig()}/></div></main>;}
