import type { Metadata } from "next";
import { AuthPage } from "@/features/auth/auth-page";
export const metadata:Metadata={title:"Create an account | InteractUp Universe"};
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){const params=await searchParams;return <AuthPage mode="sign-up" next={typeof params.next==="string"?params.next:undefined} notice={params.link==="expired"?"This authentication link is invalid or expired. Request a fresh link.":params.updated==="1"?"Password updated. Sign in again.":params.signedOut==="1"?"Signed out of this browser. Your guest originals remain separate.":undefined}/>;}
