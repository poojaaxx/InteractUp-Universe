import type { Metadata } from "next";
export const metadata: Metadata = { alternates: { canonical: "/" } };
import { Hero } from "@/features/home/hero";
import { HomepageSections, SiteFooter } from "@/features/home/homepage-sections";

export default function Home() {
  return <><main id="main-content" tabIndex={-1}><Hero /><HomepageSections /></main><SiteFooter /></>;
}
