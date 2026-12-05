import type { AudienceId } from "@/features/discovery/content";

export type JourneyStage = { title: string; detail: string; action: "discover" | "practice" | "passport" | "official" };
export type AudienceExperienceContent = {
  id: AudienceId; slug: string; label: string; eyebrow: string; title: string; accent: string;
  intro: string; interactionTitle: string; interactionNote: string; stages: JourneyStage[];
};
export const audienceExperiences: AudienceExperienceContent[] = [
  { id: "students", slug: "students", label: "Students", eyebrow: "BEYOND THE CLASSROOM", title: "Find your voice.", accent: "Make room for possibility.", intro: "A first conversation. An idea you share. Something you try beyond your timetable. Choose a direction and take one useful step.", interactionTitle: "Your next small move", interactionNote: "An editorial development roadmap, not a programme curriculum or measure of improvement.", stages: [
    { title: "Discover", detail: "Choose confidence, connection or ideas. A direction highlights relevant references; your explicit filters still apply.", action: "discover" },
    { title: "Try", detail: "Use the original optional speaking prompt. Thirty seconds, or untimed reflection. No microphone, assessment or score.", action: "practice" },
    { title: "Reflect", detail: "After practice, consider what you might try differently. Notes in the existing exercise are not saved or sent.", action: "practice" },
    { title: "Return", detail: "Review the existing local Passport demo. Only actual timer completion adds its local marker; choosing a stage does not.", action: "passport" },
  ] },
  { id: "professionals", slug: "professionals", label: "Young professionals", eyebrow: "A DIFFERENT KIND OF WORK IN PROGRESS", title: "Your next chapter.", accent: "A fresh perspective.", intro: "Make space for expression, peer learning and conversations beyond your working day. Plan a practical next step without another profile to build.", interactionTitle: "What would you like to make space for?", interactionNote: "This planner maps your objective to editorial goal tags. It does not match jobs, mentors or confirmed events.", stages: [
    { title: "Speak clearly", detail: "Explore speaking references and a self-guided prompt. Ask the organiser about current access and commitment.", action: "practice" },
    { title: "Exchange perspectives", detail: "Read the published peer-learning and archived connection references. No current networking date is implied.", action: "discover" },
    { title: "Share an idea", detail: "Explore early-work feedback and learning through exchange. These are published contexts, not a professional placement service.", action: "discover" },
  ] },
  { id: "institutions", slug: "institutions", label: "Colleges & institutions", eyebrow: "LEARNING, PUT INTO PRACTICE", title: "Beyond the lecture.", accent: "Into the experience.", intro: "Explore the published University Immersion approach in New Delhi. Give faculty a concrete starting point for discussing applied learning with InteractUp.", interactionTitle: "Inside the published learning cycle", interactionNote: "Source-described formats, not a confirmed itinerary, guaranteed outcome or independently audited delivery.", stages: [
    { title: "Applied simulation", detail: "The programme describes working with an open brief, a live setting and limited resources. Discuss what is suitable for your cohort.", action: "official" },
    { title: "Facilitated debrief", detail: "The published approach includes discussion of decisions and team dynamics after an activity.", action: "official" },
    { title: "Observation", detail: "The source describes observing communication and leadership during participation. No assessment or certification is issued by this preview.", action: "official" },
    { title: "Faculty perspective", detail: "The page describes qualitative cohort feedback. Confirm the actual format, consent, terms and access with the organiser.", action: "official" },
  ] },
  { id: "companies", slug: "companies", label: "Companies & brands", eyebrow: "START WITH A USEFUL QUESTION", title: "Connect with ambition.", accent: "Explore common ground.", intro: "Bring your objective into a conversation. InteractUp publishes a partnership-query contact; a company-specific commercial offer has not been verified.", interactionTitle: "What brings you to the table?", interactionNote: "These are visitor interests and preparation prompts, not offered packages, partnerships or guaranteed access to talent.", stages: [
    { title: "Community engagement", detail: "Describe who you hope to engage and why. Ask which current activities, if any, are appropriate, and how participant consent is handled.", action: "official" },
    { title: "Educational collaboration", detail: "Review the published institutional immersion context. Ask whether there is an appropriate role for your organisation; none is promised here.", action: "official" },
    { title: "Events & development", detail: "Outline a topic and intended audience. Ask about current formats, responsibilities and availability rather than assuming an event exists.", action: "official" },
    { title: "Entrepreneurship support", detail: "Use the published early-idea discussion context as a starting point. No sponsorship, funding, recruitment or incubation arrangement is offered here.", action: "official" },
  ] },
  { id: "participants", slug: "communities", label: "Community participants", eyebrow: "THERE IS ROOM FOR YOUR CURIOSITY", title: "Bring an interest.", accent: "Begin a conversation.", intro: "Speaking, listening and exchanging ideas are ways to begin. Explore the published references, then ask what participation looks like today.", interactionTitle: "What would you bring to a conversation?", interactionNote: "Interest choices highlight editorial relevance. They do not identify members, connect people or establish current membership availability.", stages: [
    { title: "A story to tell", detail: "Start with speaking and expression. Try a prompt privately before exploring the published speaking context.", action: "practice" },
    { title: "A different perspective", detail: "Explore the archived Connect Circle reference and peer exchange. Confirm whether a suitable current activity exists.", action: "discover" },
    { title: "Something to share", detail: "Read how the published Mind Nutrients model approaches learning and explaining topics to peers. Current access requires confirmation.", action: "discover" },
  ] },
  { id: "founders", slug: "founders", label: "Aspiring entrepreneurs", eyebrow: "SMALL QUESTIONS. REAL STARTING POINTS.", title: "Every idea starts",
    accent: "with a what-if.", intro: "Give an early idea a clearer question. Explore the published Startup Launchpad context without a funding promise or a matching algorithm.", interactionTitle: "From a thought to a useful next question", interactionNote: "Our editorial idea-to-action guidance, not InteractUp's official curriculum. Optional reflection stays in this page's memory and disappears on reload or leaving.", stages: [
    { title: "Notice the problem", detail: "Who encounters the problem, and what is difficult today? Write a short private note if useful; avoid confidential information on a shared screen.", action: "practice" },
    { title: "Make it explainable", detail: "Try describing the problem in one sentence using the existing what-if practice prompt. There is no scoring or evaluation.", action: "practice" },
    { title: "Seek perspective", detail: "Startup Launchpad's published check-in context discusses early feedback and launch roadblocks. Verify current participation directly.", action: "discover" },
    { title: "Choose a next step", detail: "Read the official initiative information and decide what question to take to the organiser. No investor, mentor or co-founder match is created here.", action: "official" },
  ] },
];
