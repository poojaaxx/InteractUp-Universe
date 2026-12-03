"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";

// Motion owns only this panel's transform. The HTML tree stays stable during enhancement.
export function TransitionPanel({ identity, children, className = "" }: { identity: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  useEffect(() => {
    const element = ref.current;
    if (!element || reduced || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false, cancel: (() => void) | undefined;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const { animate } = await import("motion/mini");
      if (disposed || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const animation = animate(element, { transform: ["translateY(6px)", "translateY(0px)"] }, { duration: .2, ease: "easeOut" });
      cancel = () => animation.cancel();
    }, { rootMargin: "200px" });
    observer.observe(element);
    return () => { disposed = true; observer.disconnect(); cancel?.(); };
  }, [identity, reduced]);
  return <div ref={ref} className={`transition-panel ${className}`}>{children}</div>;
}
