"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main id="main-content" tabIndex={-1} className="container recovery-page" data-surface="light"><p className="section-kicker">LET’S PICK UP THE THREAD</p><h1>Something interrupted this page.</h1><p>No save or request is confirmed here. Try again, or return to discovery.</p><div><button onClick={reset}>Try again</button><Link prefetch={false} href="/constellation">Return to discovery</Link></div></main>;
}
