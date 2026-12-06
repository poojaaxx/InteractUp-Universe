import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { audienceExperiences } from "@/features/audiences/content";
import { AudienceExperience } from "@/features/audiences/audience-experience";
import { parseQuery } from "@/features/constellation/model";
import "../audiences.css";

type Props = { params: Promise<{ audience: string }>; searchParams: Promise<Record<string,string | string[] | undefined>> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { audience } = await params; const content = audienceExperiences.find(item => item.slug === audience);
  return content ? { title: `${content.label} — InteractUp Universe`, description: content.intro, alternates: { canonical: `/for/${content.slug}` } } : {};
}
export default async function AudiencePage({ params, searchParams }: Props) {
  const { audience } = await params; const content = audienceExperiences.find(item => item.slug === audience);
  if (!content) notFound();
  const query = new URLSearchParams();
  for (const [key,value] of Object.entries(await searchParams)) if (typeof value === "string") query.set(key,value);
  return <main id="main-content" tabIndex={-1}><AudienceExperience key={content.id} content={content} initial={parseQuery(query)}/></main>;
}
