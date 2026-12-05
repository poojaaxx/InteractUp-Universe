import type { GoalId } from "@/features/home/goals";

export const audiences = [
  { id: "students", label: "Students", line: "Find your voice. Find your people.", description: "Make space for conversations, practical learning and ideas beyond your classroom.", action: "Explore student paths" },
  { id: "professionals", label: "Young professionals", line: "Bring a new perspective to work.", description: "Explore peer learning, speaking and the connections that make a working life more human.", action: "Explore professional paths" },
  { id: "institutions", label: "Colleges & institutions", line: "Take learning beyond the lecture.", description: "Discover the published University Immersion programme and a different setting for teamwork and leadership.", action: "Explore institutional learning" },
  { id: "companies", label: "Companies & brands", line: "Start with a shared possibility.", description: "Have an idea for collaboration? Take it to InteractUp through their official enquiry channel.", action: "Explore collaboration" },
  { id: "participants", label: "Community participants", line: "A conversation is a place to start.", description: "Explore speaking and peer connection at your own pace. You do not need a profile to look around.", action: "Explore community paths" },
  { id: "founders", label: "Aspiring entrepreneurs", line: "Give your what-if some company.", description: "Explore idea sharing, peer feedback and the published Startup Launchpad initiative.", action: "Explore founder paths" },
] as const;
export type AudienceId = (typeof audiences)[number]["id"];
export type AudiencePreference = AudienceId | "all";
export function isAudience(value: unknown): value is AudiencePreference {
  return value === "all" || audiences.some(audience => audience.id === value);
}

export type InitiativeId = "fluency" | "connect" | "nutrients" | "launchpad" | "immersion";
export function isInitiative(value: unknown): value is InitiativeId {
  return ["fluency", "connect", "nutrients", "launchpad", "immersion"].includes(value as string);
}
export type Initiative = {
  id: InitiativeId;
  name: string;
  category: string;
  summary: string;
  detail: string;
  source: { url: string; label: string; reviewed: string; caveat: string };
  // Editorial discovery tags, not official eligibility rules or partnership claims.
  discovery: { goals: GoalId[]; audiences: AudienceId[] };
  art: "voice" | "table" | "fold" | "spark" | "window";
  catalogue: { type: "speaking" | "exchange" | "enterprise" | "institutional"; keywords: string[]; participation: string; verification: "published-reference" | "archive-reference"; availability: "unverified" };
};

const references: Omit<Initiative, "catalogue">[] = [
  { id: "fluency", name: "Fluency chapters", category: "Speaking & expression", summary: "Explore InteractUp’s published focus on impromptu speaking and expression.", detail: "The published chapters focus on impromptu speaking. Explore the speaking activity, then ask about chapter access and commitment.", source: { url: "https://www.interactup.in/#booth", label: "Official InteractUp website", reviewed: "3 December 2026", caveat: "Published description. Current schedules, fees and availability are unverified." }, discovery: { goals: ["confidence"], audiences: ["students", "professionals", "participants"] }, art: "voice" },
  { id: "connect", name: "Connect Circle", category: "Peer connection · archive reference", summary: "A peer-connection initiative named in a published meetup announcement.", detail: "This reference comes from an older announcement. It establishes the name, not a current meetup or an available place.", source: { url: "https://www.interactup.in/#announcements", label: "Official announcement archive", reviewed: "3 December 2026", caveat: "May 2026 announcement. Current activity, location and availability require confirmation." }, discovery: { goals: ["connections"], audiences: ["students", "professionals", "participants", "founders"] }, art: "table" },
  { id: "nutrients", name: "Mind Nutrients", category: "Learning through exchange", summary: "Peer-led learning built around sharing and explaining practical topics.", detail: "Participants study business topics and explain them to peers. The published model is invitation-based; ask about current subjects and access.", source: { url: "https://www.interactup.in/#nutrients", label: "Official initiative description", reviewed: "3 December 2026", caveat: "Published description; no current session or acceptance is implied." }, discovery: { goals: ["ideas", "connections"], audiences: ["students", "professionals", "founders", "participants"] }, art: "fold" },
  { id: "launchpad", name: "Startup Launchpad", category: "Ideas into practice", summary: "An initiative for sharing early ideas and seeking peer feedback.", detail: "Published peer check-ins cover early feedback and product mockups. Prepare an idea and a question for discussion. This preview does not offer funding, matching or application delivery.", source: { url: "https://www.interactup.in/#startup", label: "Official Startup Launchpad description", reviewed: "3 December 2026", caveat: "Published description. Confirm current participation directly with the organiser." }, discovery: { goals: ["ideas", "confidence"], audiences: ["students", "professionals", "founders"] }, art: "spark" },
  { id: "immersion", name: "University Immersion", category: "Institutional experiential learning", summary: "A published New Delhi programme combining applied activities and reflection.", detail: "The programme page describes teamwork, leadership, market challenges and workshops. Discuss a suitable format directly with InteractUp; no terms or outcomes are guaranteed here.", source: { url: "https://www.interactup.in/immersion.html", label: "Official University Immersion programme", reviewed: "3 December 2026", caveat: "Published programme. Current pricing, dates, terms and availability require confirmation." }, discovery: { goals: ["confidence", "connections", "ideas"], audiences: ["institutions"] }, art: "window" },
];

export const programmeTypes = [
  { id: "speaking", label: "Speaking" }, { id: "exchange", label: "Peer exchange" },
  { id: "enterprise", label: "Idea development" }, { id: "institutional", label: "Institutional" },
] as const;
const catalogueDetails: Record<InitiativeId, Initiative["catalogue"]> = {
  fluency: { type: "speaking", keywords: ["communication", "voice", "confidence", "impromptu", "leadership"], participation: "Explore the published speaking activity; ask the organiser about chapter access and commitment.", verification: "published-reference", availability: "unverified" },
  connect: { type: "exchange", keywords: ["networking", "friends", "meetup", "peers"], participation: "An archived meetup reference. Ask whether a suitable current circle exists before making plans.", verification: "archive-reference", availability: "unverified" },
  nutrients: { type: "exchange", keywords: ["teaching", "business", "learning", "topics", "peer"], participation: "The published peer-learning model is invitation-based. Check current subjects and access with the organiser.", verification: "published-reference", availability: "unverified" },
  launchpad: { type: "enterprise", keywords: ["startup", "entrepreneur", "founder", "product", "feedback", "MVP", "collaboration"], participation: "Bring an early idea and questions about feedback. Confirm the current participation process on the official source.", verification: "published-reference", availability: "unverified" },
  immersion: { type: "institutional", keywords: ["college", "university", "education", "Delhi", "leadership", "teamwork", "workshops"], participation: "Discuss cohort needs, applied activities and a suitable programme format with InteractUp. Terms require confirmation.", verification: "published-reference", availability: "unverified" },
};
export const initiatives: Initiative[] = references.map(item => ({ ...item, source: { ...item.source, reviewed: "5 December 2026" }, catalogue: catalogueDetails[item.id] }));

export function initiativeRelationship(a: Initiative, b: Initiative) {
  return a.id === b.id ? [] : a.discovery.goals.filter(goal => b.discovery.goals.includes(goal));
}

export function suggestedInitiatives(goal: GoalId, audience: AudiencePreference) {
  return initiatives.filter(item => audience === "all" || item.discovery.audiences.includes(audience)).sort((a, b) => Number(b.discovery.goals.includes(goal)) - Number(a.discovery.goals.includes(goal)));
}

// Original editorial practice prompts: these are not official event content.
export const practicePrompts = [
  { id: "small-step", title: "A small step", text: "What is one small thing you would try if you felt a little braver?" },
  { id: "better-question", title: "A better question", text: "What is a question you wish people asked more often?" },
  { id: "what-if", title: "Your what-if", text: "Describe an everyday problem you would like to make a little better." },
] as const;

// Illustrative product steps, never presented as already-earned user activity.
export const passportExamples = [
  { title: "Find a direction", description: "Keep a goal in view as you explore.", label: "Illustrative step" },
  { title: "Try something small", description: "Finish the optional timer to add a local demo milestone.", label: "Local demonstration" },
  { title: "Return with curiosity", description: "Return to your Passport to review saved paths, practice and reflections.", label: "Continue your journey" },
] as const;
