import type { Metadata } from "next";
import { ConstellationExperience } from "@/features/constellation/constellation-experience";
import { parseQuery } from "@/features/constellation/model";
import "./constellation.css";

export const metadata:Metadata={alternates:{canonical:"/constellation"}, title: "Community Constellation — InteractUp Universe", description: "Follow shared interests through InteractUp's published initiatives. Explore the woven landscape or accessible directory, with source-linked details and useful next steps." };
export default async function ConstellationPage({ searchParams }: { searchParams: Promise<Record<string,string | string[] | undefined>> }) {
  const raw = await searchParams;
  const params = new URLSearchParams();
  for (const [key,value] of Object.entries(raw)) if (typeof value === "string") params.set(key,value);
  return <main id="main-content" tabIndex={-1}><ConstellationExperience initial={parseQuery(params)}/></main>;
}
