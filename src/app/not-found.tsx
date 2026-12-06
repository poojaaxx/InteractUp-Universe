import Link from "next/link";
export default function NotFound() {
  return <main id="main-content" tabIndex={-1} className="container recovery-page" data-surface="light"><p className="section-kicker">A DIFFERENT TURN</p><h1>404 — This path isn’t here.</h1><p>You can return to discovery without losing your saved progress.</p><div><Link prefetch={false} href="/constellation">Explore the Constellation</Link><Link prefetch={false} href="/">Back to the homepage</Link></div></main>;
}
