"use client";
import { useEffect } from "react";

export function ScrollNarrative() {
  useEffect(() => {
    const media = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const root = document.getElementById("homepage-story");
    if (!root) return;
    let disposed = false, cleanup: (() => void) | undefined;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || !media.matches) return;
      observer.disconnect();
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed || !media.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        for (const path of root.querySelectorAll<SVGPathElement>(".story-thread")) {
          gsap.fromTo(path, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: path.closest("section"), start: "top 85%", end: "bottom 50%", scrub: .45 } });
        }
        for (const intro of root.querySelectorAll<HTMLElement>(".section-intro, .story-statement")) {
          gsap.fromTo(intro, { y: 10 }, { y: 0, duration: .4, ease: "power2.out", scrollTrigger: { trigger: intro, start: "top 90%", once: true } });
        }
      }, root);
      root.setAttribute("data-scroll-motion", "active");
      const resize = new ResizeObserver(() => ScrollTrigger.refresh());
      resize.observe(root);
      cleanup = () => { resize.disconnect(); context.revert(); root.setAttribute("data-scroll-motion", "static"); };
    }, { rootMargin: "0px" });
    observer.observe(root);
    function preferenceChange() { cleanup?.(); cleanup = undefined; }
    media.addEventListener("change", preferenceChange);
    return () => { disposed = true; observer.disconnect(); cleanup?.(); media.removeEventListener("change", preferenceChange); };
  }, []);
  return null;
}
