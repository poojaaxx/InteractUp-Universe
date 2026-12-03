export const goals = [
  {
    id: "confidence",
    number: "01",
    title: "Build confidence",
    description: "Find your voice. Make your next move.",
    context: "A little courage opens a whole new direction.",
    short: "Confidence",
  },
  {
    id: "connections",
    number: "02",
    title: "Find connections",
    description: "Meet new perspectives. Find your people.",
    context: "Your next connection could change your perspective.",
    short: "Connection",
  },
  {
    id: "ideas",
    number: "03",
    title: "Bring ideas to life",
    description: "Follow your curiosity. Start something.",
    context: "Give that what-if a place to begin.",
    short: "Ideas",
  },
] as const;

export type GoalId = (typeof goals)[number]["id"];

export function isGoal(value: string | null): value is GoalId {
  return goals.some((goal) => goal.id === value);
}
