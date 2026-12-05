import type { Metadata } from "next";
import { NavigatorExperience } from "@/features/growth/navigator-experience";
import { parseQuery } from "@/features/constellation/model";
import "../growth.css";
export const metadata:Metadata={alternates:{canonical:"/navigator"},title:"Growth Navigator — InteractUp Universe",description:"Turn your interests into a short, explainable journey. Keep a plan on this device or save it to your account. No AI or registration is involved."};
export default async function NavigatorPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const params=new URLSearchParams();for(const [key,value] of Object.entries(await searchParams))if(typeof value==="string")params.set(key,value);
  return <main id="main-content" tabIndex={-1}><noscript><p className="container">Planning controls need JavaScript. Published reference descriptions and links remain readable.</p></noscript><NavigatorExperience initial={parseQuery(params)}/></main>;
}
