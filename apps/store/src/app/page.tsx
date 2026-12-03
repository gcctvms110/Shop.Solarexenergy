const categories = [
  ["Solar Panels", "Explore panel technologies for residential and commercial projects."],
  ["Batteries", "Compare energy storage options for your system requirements."],
  ["Solar Solutions", "Get guidance on a solar setup tailored to your needs."],
];

export default function Home() {
  return <>
    <div className="topbar"><div className="container">Solar energy solutions for homes and businesses</div></div>
    <header className="header"><nav className="container nav" aria-label="Main navigation">
      <a className="brand" href="/" aria-label="Solarex Energy home">solarex<span>energy</span></a>
      <div className="links"><a href="/solar-panels">Solar Panels</a><a href="/batteries">Batteries</a><a href="/solar-solutions">Solutions</a><a href="/about">About</a><a href="/contact">Contact</a></div>
      <div className="actions"><a className="account" href="/account">Account</a><a className="button" href="/quote">Request a Quote</a></div>
    </nav></header>
    <main>
      <section className="hero"><div className="container hero-grid"><div>
        <div className="eyebrow">Powering a brighter tomorrow</div>
        <h1>Make the switch to smarter energy.</h1>
        <p>Discover solar panels and battery solutions for your energy goals. Talk with our team to find the right fit for your project.</p>
        <div className="hero-actions"><a className="button" href="/quote">Get a free quote</a><a href="/solar-panels">Explore products →</a></div>
      </div><div className="art" role="img" aria-label="Illustration of solar panels on a rooftop beneath a sunny sky"><div className="sun"/><div className="roof"/><div className="panel"/></div></div></section>
      <section className="container benefits" aria-label="Ways we can help"><div className="benefit"><b>Choose with confidence</b><span>Compare product details once verified information is available.</span></div><div className="benefit"><b>Plan your project</b><span>Share your requirements and request help from our team.</span></div><div className="benefit"><b>Local support</b><span>Ask about availability, delivery, and installation options.</span></div></section>
      <section className="section"><div className="container"><div className="eyebrow">Explore</div><h2>Find the right energy solution</h2><p className="section-intro">Browse the main product and service areas.</p><div className="category-grid">{categories.map(([title, text]) => <a className="category" href={title === "Batteries" ? "/batteries" : title === "Solar Panels" ? "/solar-panels" : "/solar-solutions"} key={title}><strong>{title} ↗</strong><span>{text}</span></a>)}</div></div></section>
    </main>
    <footer className="footer"><div className="container footer-inner"><a className="brand" href="/">solarex<span>energy</span></a><span>Solar products and solutions. Contact us for current availability and pricing.</span><a href="/contact">Contact our team →</a></div></footer>
  </>;
}
