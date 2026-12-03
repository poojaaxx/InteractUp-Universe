"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { focusSection, useDestination, type Destination } from "./experience-provider";

const audiences: { label: string; destination: Destination }[] = [
  { label: "Students", destination: "students" },
  { label: "Young professionals", destination: "professionals" },
  { label: "Colleges & institutions", destination: "institutions" },
  { label: "Companies & brands", destination: "companies" },
  { label: "Community participants", destination: "participants" },
  { label: "Aspiring entrepreneurs", destination: "founders" },
];

function Brand() {
  return <Link className="brand" href="/" aria-label="InteractUp Universe home" aria-current="page">
    <svg className="brand-symbol" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M4 29V17H16V5M13 29V23H25V5M22 29H32V5" stroke="currentColor" strokeWidth="2.5" />
      <path d="M11 10L16 5L21 10" stroke="currentColor" strokeWidth="2.5" />
    </svg>
    <span className="brand-type">InteractUp<span>UNIVERSE</span></span>
  </Link>;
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
        <a href="#opportunities" onClick={event => { event.preventDefault(); navigate("explore"); }}>Explore</a>
        <a href="#opportunities" onClick={event => { event.preventDefault(); navigate("events"); }}>Events & initiatives</a>
        <details className="audience-disclosure" ref={disclosure}>
          <summary>For you <ChevronDown size={13} aria-hidden="true" /></summary>
          <div className="audience-popover"><p className="eyebrow">YOUR OWN WAY FORWARD</p>{audiences.map(({ label, destination }) => <button key={label} onClick={() => navigate(destination)}>{label}<ArrowUpRight size={15} aria-hidden="true" /></button>)}<span className="popover-note">Choose a starting point. Explore freely.</span></div>
        </details>
        <a href="#about" onClick={event => { event.preventDefault(); navigate("about"); }}>About</a>
      </nav>
      <Button className="header-action" variant="outline" onClick={() => navigate("navigator")}>Find my path <ArrowUpRight size={17} aria-hidden="true" /></Button>
      <button ref={menuButton} className="mobile-menu-trigger icon-button" aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(true)}><Menu size={24} aria-hidden="true" /></button>
    </div>
    <Modal open={mobileOpen} onClose={() => setMobileOpen(false)} labelledBy="mobile-menu-title" className="mobile-navigation">
      <div id="mobile-navigation">
        <p className="eyebrow" id="mobile-menu-title">YOUR UNIVERSE, AT A GLANCE</p>
        <nav aria-label="Mobile navigation"><a href="#main-content" aria-current="page" onClick={event => { event.preventDefault(); setMobileOpen(false); focusSection("main-content"); }}>Home <span>01</span></a><button onClick={() => navigate("explore")}>Explore <ArrowUpRight aria-hidden="true" /></button><button onClick={() => navigate("ecosystem")}>Ecosystem <ArrowUpRight aria-hidden="true" /></button><button onClick={() => navigate("about")}>About <ArrowUpRight aria-hidden="true" /></button></nav>
        <p className="eyebrow mobile-audience-title">FIND YOUR PLACE</p>
        <div className="mobile-audiences">{audiences.map(({ label, destination }) => <button key={label} onClick={() => navigate(destination)}>{label}<ArrowUpRight size={16} aria-hidden="true" /></button>)}</div>
        <p className="popover-note">Explore here. Confirm participation on the official site.</p>
      </div>
    </Modal>
  </header>;
}
