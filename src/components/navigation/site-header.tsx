"use client";

import { AccountNavLink } from "@/features/account/mode-status";
import { AccountNavigation } from "@/features/account/account-navigation";
import { useEffect, useRef, useState } from "react";
import { audienceRoutes } from "@/features/discovery/audience-routes";
import type { AudienceId } from "@/features/discovery/content";
import { ContextLink } from "./context-link";
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { useDestination, type Destination } from "./experience-provider";

const audiences: { label: string; destination: Destination }[] = [
  { label: "Students", destination: "students" },
  { label: "Young professionals", destination: "professionals" },
  { label: "Colleges & institutions", destination: "institutions" },
  { label: "Companies & brands", destination: "companies" },
  { label: "Community participants", destination: "participants" },
  { label: "Aspiring entrepreneurs", destination: "founders" },
];

function Brand() {
  return <ContextLink className="brand" href="/" label="InteractUp Universe home">
    <svg className="brand-symbol" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M4 29V17H16V5M13 29V23H25V5M22 29H32V5" stroke="currentColor" strokeWidth="2.5" />
      <path d="M11 10L16 5L21 10" stroke="currentColor" strokeWidth="2.5" />
    </svg>
    <span className="brand-type">InteractUp<span>UNIVERSE</span></span>
  </ContextLink>;
}

export function SiteHeader() {
  const openDestination = useDestination();
  const [mobileOpen, setMobileOpen] = useState(false);
  const disclosure = useRef<HTMLDetailsElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape" && disclosure.current?.open) {
        disclosure.current.open = false;
        disclosure.current.querySelector("summary")?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !disclosure.current?.contains(event.target) && disclosure.current) disclosure.current.open = false;
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", dismiss); document.removeEventListener("pointerdown", outside); };
  }, []);

  function navigate(destination: Destination) {
    if (disclosure.current?.open) {
      disclosure.current.open = false;
      disclosure.current.querySelector("summary")?.focus();
    }
    if (mobileOpen) {
      setMobileOpen(false);
      menuButton.current?.focus();
    }
    openDestination(destination);
  }

  return <header className="site-header" data-surface="dark">
    <div className="container header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        <ContextLink href="/constellation">Explore</ContextLink>
        <ContextLink href="/" hash="opportunities" onClick={event => { event.preventDefault(); navigate("events"); }}>Events & initiatives</ContextLink>
        <details className="audience-disclosure" ref={disclosure}>
          <summary>For you <ChevronDown size={13} aria-hidden="true" /></summary>
          <div className="audience-popover"><p className="eyebrow">QUICK HOMEPAGE PATH / FULL GUIDE</p>{audiences.map(({ label, destination }) => <div key={label} className="desktop-audience-route"><button onClick={() => navigate(destination)}>{label}</button><ContextLink href={audienceRoutes[destination as AudienceId]} onClick={() => { if(disclosure.current) disclosure.current.open=false; }} label={`Open ${label.toLowerCase()} guide`}>Guide<ArrowUpRight size={15} aria-hidden="true" /></ContextLink></div>)}<div className="product-navigation"><AccountNavLink onClick={() => { if(disclosure.current) disclosure.current.open=false; }}/><ContextLink href="/navigator">Growth Navigator</ContextLink><ContextLink href="/passport">Growth Passport</ContextLink></div><span className="popover-note">Choose a starting point. Explore freely.</span></div>
        </details>
        <ContextLink href="/" hash="about" onClick={event => { event.preventDefault(); navigate("about"); }}>About</ContextLink>
      </nav>
      <div className="header-utilities"><ContextLink className="button button--outline header-action" href="/navigator">Find my path <ArrowUpRight size={17} aria-hidden="true" /></ContextLink><AccountNavigation /></div>
      <button ref={menuButton} className="mobile-menu-trigger icon-button" aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(true)}><Menu size={24} aria-hidden="true" /></button>
    </div>
    <Modal open={mobileOpen} onClose={() => setMobileOpen(false)} labelledBy="mobile-menu-title" className="mobile-navigation">
      <div id="mobile-navigation">
        <p className="eyebrow" id="mobile-menu-title">YOUR UNIVERSE, AT A GLANCE</p>
        <nav aria-label="Mobile navigation"><AccountNavLink onClick={()=>setMobileOpen(false)}/><ContextLink href="/" onClick={() => setMobileOpen(false)}>Home <span>01</span></ContextLink><button onClick={() => navigate("constellation")}>Explore <ArrowUpRight aria-hidden="true" /></button><button onClick={() => navigate("ecosystem")}>Ecosystem <ArrowUpRight aria-hidden="true" /></button><button onClick={() => navigate("about")}>About <ArrowUpRight aria-hidden="true" /></button><ContextLink href="/navigator" onClick={()=>setMobileOpen(false)}>Navigator <ArrowUpRight aria-hidden="true"/></ContextLink><ContextLink href="/passport" onClick={()=>setMobileOpen(false)}>Passport <ArrowUpRight aria-hidden="true"/></ContextLink></nav>
        <p className="eyebrow mobile-audience-title">QUICK HOMEPAGE PATH / FULL GUIDE</p>
        <div className="mobile-audiences">{audiences.map(({ label, destination }) => <div key={label} className="mobile-audience-route"><button onClick={() => navigate(destination)}>{label}</button><ContextLink href={audienceRoutes[destination as AudienceId]} onClick={() => setMobileOpen(false)} label={`Open ${label.toLowerCase()} guide`}>Guide <ArrowUpRight size={16} aria-hidden="true" /></ContextLink></div>)}</div>
        <p className="popover-note">Explore here. Confirm participation on the official site.</p>
      </div>
    </Modal>
  </header>;
}
