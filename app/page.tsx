import Link from "next/link";

const features = [
  { icon: "🏍️", title: "Bike listings", text: "Browse approved bike listings in the Chennai demo marketplace." },
  { icon: "🚘", title: "Car listings", text: "Explore car listings and available demo options." },
  { icon: "🔐", title: "Real accounts", text: "Create an account and manage your own requests and listings." },
];

export default function Home() {
  return <main>
    <header className="shell nav">
      <Link className="brand" href="/">book<span>now</span>.</Link>
      <nav className="navlinks"><a href="#features">Features</a><a href="#how">How it works</a><a href="#safety">Safety</a></nav>
      <div className="nav-actions"><Link className="nav-login" href="/login">Sign in</Link><Link className="navcta" href="/dashboard">Open app ↗</Link></div>
    </header>
    <section className="shell hero">
      <div><div className="eyebrow">Chennai-first · Bike & car marketplace</div><h1>Your city.<br />Your ride.<br /><em>Booknow.</em></h1>
        <p className="lead">A connected marketplace for customers and vehicle owners. Create an account, submit a vehicle listing, and save booking requests in one place.</p>
        <div className="actions"><Link className="primary" href="/login">Get started ↗</Link><Link className="secondary" href="/dashboard">View dashboard</Link></div>
        <div className="hero-proof"><span>✓ Supabase accounts</span><span>✓ Secure row-level access</span><span>✓ Owner review flow</span></div>
      </div>
      <div className="visual" aria-label="BookNow city route preview"><div className="maplabel">CHENNAI · MARKETPLACE PREVIEW</div><div className="route" /><div className="pin one" /><div className="pin two" /><div className="floating-chip chip-top">● CUSTOMER ACCOUNTS</div><div className="floating-chip chip-bottom">● OWNER LISTINGS</div><div className="ridecard"><strong>Every trip starts here.</strong><p>Sign in, browse approved listings, and save a demo request.</p></div></div>
    </section>
    <section className="shell section" id="features"><div className="eyebrow">The platform</div><h2>Everything in one place.</h2><div className="cards">{features.map((item) => <article className="card" key={item.title}><div className="symbol">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
    <section className="shell section" id="how"><div className="eyebrow">Simple workflow</div><h2>From account to request.</h2><div className="cards"><article className="card"><div className="symbol">01</div><h3>Create an account</h3><p>Sign up as a customer or request vehicle-owner access.</p></article><article className="card"><div className="symbol">02</div><h3>List or browse</h3><p>Owners submit listings for review. Customers can browse approved listings.</p></article><article className="card"><div className="symbol">03</div><h3>Save a request</h3><p>Keep demo booking requests and their status in your dashboard.</p></article></div></section>
    <section className="shell" id="safety"><div className="notice"><strong>Development mode:</strong> BookNow supports accounts, listing review and demo booking records. It does not dispatch drivers, arrange passenger transport, verify legal eligibility, or collect payments. A real transport launch requires adult-operated legal, regulatory, insurance, safety and operational review.</div></section>
    <footer className="shell footer"><span className="brand">book<span>now</span>.</span><span>Chennai-first marketplace · Software prototype</span></footer>
  </main>;
}
