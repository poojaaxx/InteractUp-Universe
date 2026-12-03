"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { useGoal } from "@/hooks/use-goal";
import { goals } from "@/features/home/goals";

const destinations = {
  explore: { title: "More possibilities. On the way.", body: "Community discovery is taking shape. Soon, you’ll be able to find people and experiences around what matters to you." },
  events: { title: "Good things to look forward to.", body: "Event discovery is coming soon. There are no events available to book on this website yet." },
  navigator: { title: "Your next step, a little clearer.", body: "A guided way to find your path is coming soon. For now, start with one of the three goals on this page." },
  about: { title: "A universe of human possibility.", body: "InteractUp Universe is a redesign concept for InteractUp, bringing connection, discovery and personal growth into one experience. This is a preview, not the official InteractUp platform." },
  students: { title: "Make room for what’s next.", body: "A student and early-career experience is on the way. You can already explore the three goals on the homepage." },
  institutions: { title: "New perspectives for your students.", body: "An institutional experience is coming soon. Programme enquiries are not open through this preview." },
  companies: { title: "Better possibilities, together.", body: "A dedicated collaboration experience is on the way. This preview does not list or imply existing brand partnerships." },
  founders: { title: "Give your what-if a beginning.", body: "A founder-focused discovery experience is coming soon. Funding, matching and applications are not available through this preview." },
} as const;

export type Destination = keyof typeof destinations;
const ExperienceContext = createContext<((destination: Destination) => void) | null>(null);

export function useDestination() {
  const context = useContext(ExperienceContext);
  if (!context) throw new Error("Destination controls require ExperienceProvider.");
  return context;
}

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [destination, setDestination] = useState<Destination | null>(null);
  const [goal] = useGoal();
  const content = destination ? destinations[destination] : null;
  return (
    <ExperienceContext value={setDestination}>
      {children}
      <Modal open={Boolean(content)} onClose={() => setDestination(null)} labelledBy="destination-title">
        {content && <div className="destination-content">
          <p className="eyebrow">{destination === "about" ? "THE INTERACTUP UNIVERSE CONCEPT" : "A LITTLE FURTHER AHEAD"}</p>
          <h2 id="destination-title">{content.title}</h2>
          <p>{content.body}</p>
          {destination !== "about" && <p className="destination-goal">Your starting point <span>{goals.find((item) => item.id === goal)?.title}</span></p>}
          <Button onClick={() => setDestination(null)}>Back to the experience <ArrowUpRight size={18} aria-hidden="true" /></Button>
        </div>}
      </Modal>
    </ExperienceContext>
  );
}
