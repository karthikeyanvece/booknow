const features = [
  { icon: "🏍️", title: "Bike rides", text: "A quick, lightweight ride option for short city journeys." },
  { icon: "🚘", title: "Car rides", text: "A comfortable option for longer trips and group travel." },
  { icon: "🧭", title: "Simple booking", text: "A clear booking flow concept with trip details in one place." },
];
export default function Home() {
  return <main>
    <header className="shell nav">
      <a className="brand" href="#">book<span>now</span>.</a>
      <nav className="navlinks"><a href="#rides">Ride options</a><a href="#how">How it works</a><a href="#safety">Safety first</a></nav>
      <a className="navcta" href="#how">Explore demo</a>
    </header>
    <section className="shell hero">
      <div><div className="eyebrow">A new way to move around Chennai</div>
        <h1>Your city.<br/>Your ride.<br/><em>Booknow.</em></h1>
        <p className="lead">A simple ride-booking marketplace concept connecting customers with bike and car ride providers. Built around clarity, convenience and trust.</p>
        <div className="actions"><a className="primary" href="#rides">Explore ride options ↗</a><a className="secondary" href="#how">How it works</a></div>
      </div>
      <div className="visual" aria-label="Illustration of a city route"><div className="maplabel">CHENNAI · CITY ROUTE PREVIEW</div><div className="route"/><div className="pin one"/><div className="pin two"/><div className="ridecard"><strong>Every trip starts here.</strong><p>Choose a ride type. Add your pickup and destination. Review the details.</p></div></div>
    </section>
    <section className="shell section" id="rides"><div className="eyebrow">Choose your ride</div><h2>Made for the way you travel.</h2><div className="cards">{features.map(item => <article className="card" key={item.title}><div className="symbol">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
    <section className="shell section" id="how"><div className="eyebrow">The concept</div><h2>Three simple steps.</h2><div className="cards"><article className="card"><div className="symbol">01</div><h3>Choose</h3><p>Select bike or car and enter your trip details.</p></article><article className="card"><div className="symbol">02</div><h3>Review</h3><p>Review the request and provider details in the demo flow.</p></article><article className="card"><div className="symbol">03</div><h3>Track</h3><p>See the booking status in a future connected app experience.</p></article></div></section>
    <section className="shell" id="safety"><div className="notice"><strong>Prototype notice:</strong> booknow is currently a development demo only. It does not arrange real rides or verify drivers, vehicles, permits, insurance or payments. Do not use it for live transport. Any real-world launch needs adult oversight and appropriate legal, insurance, safety and operational checks first.</div></section>
    <footer className="shell footer"><span className="brand">book<span>now</span>.</span><span>Chennai-first marketplace concept · Built in progress</span></footer>
  </main>;
}
