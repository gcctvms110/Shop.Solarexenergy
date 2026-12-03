"use client";

import { useMemo, useState } from "react";

type Product = { name: string; brand: string; price: number; kind: "battery" | "inverter"; tag?: string };

const products: Product[] = [
  { name: "ULTRA 5Kwh Lithium Battery", brand: "SOLAREX BATTERIES", price: 230000, kind: "battery", tag: "Top pick" },
  { name: "ULTRA 12KW-51.2V IP54 HYBRID Solar Inverter", brand: "SOLAREX INVERTERS", price: 260000, kind: "inverter", tag: "Bestseller" },
  { name: "ULTRA 10KW-51.2V IP54 HYBRID Solar Inverter", brand: "SOLAREX INVERTERS", price: 230000, kind: "inverter" },
  { name: "ULTRA 8KW-51.2V IP54 HYBRID Solar Inverter", brand: "SOLAREX INVERTERS", price: 220000, kind: "inverter" },
  { name: "ULTRA 6KW-51.2V IP54 HYBRID Solar Inverter", brand: "SOLAREX INVERTERS", price: 130000, kind: "inverter" },
  { name: "ULTRA 16Kwh Lithium Battery", brand: "SOLAREX BATTERIES", price: 620000, kind: "battery" },
];

const money = (amount: number) => `Rs.${amount.toLocaleString("en-PK")}.00`;

function Brand() {
  return <a className="brand" href="#home" aria-label="Solarex Energy home"><span className="brand-mark"><i /><i /><i /><b /></span><span className="brand-words">SOLAREX<small>ENERGY</small></span></a>;
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
    cart: <><path d="M2 3h2l2.3 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 1.9-1.4L20 8H5"/><circle cx="9" cy="20" r="1"/><circle cx="17" cy="20" r="1"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    box: <><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="M3 7v10l9 5 9-5V7M12 12v10"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    check: <><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    bolt: <path d="m13 2-3 8h7L8 22l3-9H5l8-11Z"/>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    globe: <><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function ProductVisual({ kind, compact = false }: { kind: Product["kind"]; compact?: boolean }) {
  return <div className={`product-visual ${kind} ${compact ? "compact" : ""}`} aria-hidden="true">
    <div className="device"><div className="device-screen"><span /><i /><i /><i /></div><div className="device-logo"><span className="mini-sun">☀</span> SOLAREX<small>ENERGY</small></div><div className="device-model">{kind === "battery" ? "51.2V 100Ah" : "HYBRID INVERTER"}</div></div>
  </div>;
}

function HeroArtwork() {
  return <div className="hero-art" aria-label="Solar battery with solar panels at sunset">
    <div className="art-sky" /><div className="art-sun" /><div className="art-mountains" />
    <div className="art-panels"><i /><i /><i /><i /><i /><i /></div>
    <div className="art-copy"><span>STORE MORE</span><strong>SOLAR ENERGY</strong><small>Reliable home battery storage<br />for everyday peace of mind</small><a href="#featured">SHOP BATTERIES <b>→</b></a></div>
    <div className="hero-battery"><ProductVisual kind="battery" compact /></div>
  </div>;
}

function ProductCard({ product, add }: { product: Product; add: () => void }) {
  return <article className="product-card">
    <a href="#featured" className="product-image" aria-label={`View ${product.name}`}><ProductVisual kind={product.kind} />{product.tag && <span className="product-tag">{product.tag}</span>}</a>
    <div className="product-info"><a className="product-name" href="#featured">{product.name}</a><span className="product-brand">{product.brand}</span>
      <div className="product-bottom"><strong>{money(product.price)}</strong><button className="add-cart" onClick={add} aria-label={`Add ${product.name} to cart`}><Icon name="cart" size={19}/></button></div>
    </div>
  </article>;
}

export default function Home() {
  const [cart, setCart] = useState(0);
  const [query, setQuery] = useState("");
  const [slide, setSlide] = useState(0);
  const shownProducts = useMemo(() => {
    const filtered = products.filter((p) => `${p.name} ${p.brand}`.toLowerCase().includes(query.toLowerCase()));
    return query ? filtered : [...filtered.slice(slide % 2), ...filtered.slice(0, slide % 2)];
  }, [query, slide]);

  return <div id="home" className="storefront">
    <div className="promo-bar"><div className="store-container promo-inner"><b>Solar Panels, Inverters & Batteries</b><span className="promo-divider"/> <a href="#categories">Residential, Commercial & Industrial Solutions</a><div className="promo-spacer"/><a href="tel:+923072946191">Call Solarex Energy: +92 307 2946191</a></div></div>
    <header className="shop-header"><div className="store-container header-main">
      <button className="icon-button mobile-menu" aria-label="Open menu"><Icon name="menu" size={23}/></button><Brand />
      <div className="search-box"><button className="category-select">All categories <span>⌄</span></button><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for products, brands and more..." aria-label="Search products"/><button className="search-button" aria-label="Search"><Icon name="search" size={22}/></button></div>
      <a className="header-icon location-link" href="#footer" aria-label="Store location"><Icon name="pin" size={23}/></a><a className="account-link" href="#footer"><span className="round-icon"><Icon name="user" size={21}/></span><span>Account<strong>Sign in</strong></span></a><button className="cart-link" aria-label={`${cart} items in cart`}><span className="cart-icon"><Icon name="cart" size={23}/><i>{cart}</i></span><span>Cart<strong>Rs.{(cart * 230000).toLocaleString("en-PK")}.00</strong></span></button>
    </div><nav className="store-container main-nav" aria-label="Main navigation"><a className="active" href="#home">Home</a><a href="#categories">BATTERIES</a><a href="#categories">INVERTOR</a><a className="deals-link" href="#deals"><Icon name="bolt" size={15}/> Deals</a><a href="#footer">Support⌄</a></nav></header>

    <main className="store-container home-content">
      <section className="hero-slider" aria-label="Featured promotion"><div className="hero-copy"><span className="hero-kicker"><i/> {slide % 2 === 0 ? "BATTERIES" : "SOLAR INVERTERS"}</span><h1>{slide % 2 === 0 ? "BATTERIES" : "POWER YOUR FUTURE"}</h1><p>SOLAREX ENERGY</p><a className="primary-button" href="#featured">Shop Now <Icon name="arrow" size={19}/></a></div><HeroArtwork/><div className="slider-dots"><button aria-label="Show battery promotion" onClick={() => setSlide(0)} className={slide % 2 === 0 ? "selected" : ""}/><button aria-label="Show inverter promotion" onClick={() => setSlide(1)} className={slide % 2 === 1 ? "selected" : ""}/><button aria-label="Show battery promotion" onClick={() => setSlide(0)}/><button aria-label="Show inverter promotion" onClick={() => setSlide(1)}/></div><div className="slider-controls"><button onClick={() => setSlide((slide + 1) % 2)} aria-label="Previous promotion">‹</button><button onClick={() => setSlide((slide + 1) % 2)} aria-label="Next promotion">›</button></div></section>

      <section className="benefit-strip" aria-label="Solarex products and services">{[["box","Solar Panels","Product range"],["shield","Solar Inverters","Hybrid & grid-tied"],["check","Solar Batteries","Energy storage"],["clock","Solar Solutions","Homes & businesses"],["chat","Karachi Support","Call our team"]].map(([icon,title,sub])=><div className="benefit-item" key={title}><span className="benefit-icon"><Icon name={icon}/></span><span><b>{title}</b><small>{sub}</small></span></div>)}</section>

      <section className="content-section categories-section" id="categories"><div className="section-heading"><h2>Shop by Category</h2><a href="#featured">View All Categories <Icon name="arrow" size={19}/></a></div><div className="category-cards"><a className="category-card" href="#featured"><span className="panel-card-art"><i/><i/><i/><i/><i/><i/></span><b>SOLAR PANELS</b><small>Panels & installation</small></a><a className="category-card" href="#featured"><ProductVisual kind="inverter"/><b>INVERTERS</b><small>Hybrid & grid-tied</small></a><a className="category-card" href="#featured"><ProductVisual kind="battery"/><b>BATTERIES</b><small>Energy storage</small></a></div></section>

      <section className="content-section featured-section" id="featured"><div className="section-heading"><div className="heading-tabs"><h2>Featured Products</h2><span>Top Picks</span></div><a href="#featured">View All <Icon name="arrow" size={19}/></a></div><div className="product-grid">{shownProducts.slice(0,5).map((p) => <ProductCard product={p} add={() => setCart((n) => n+1)} key={p.name}/>)}</div>{query && shownProducts.length === 0 && <p className="no-results">No products match “{query}”. Try “battery” or “inverter”.</p>}</section>

      <section className="campaign-grid" id="deals"><a className="campaign battery-campaign" href="#categories"><div><small>OUR OFFERS</small><b>STORE MORE<br/><em>SOLAR ENERGY</em></b><span>BATTERIES</span><i className="campaign-button">Shop Now →</i></div><ProductVisual kind="battery" compact/></a><a className="campaign inverter-campaign" href="#categories"><div><small>OUR OFFERS</small><b>POWER<br/><em>YOUR FUTURE</em></b><span>INVERTERS</span><i className="campaign-button">Shop Now →</i></div><ProductVisual kind="inverter" compact/></a><a className="campaign solution-campaign" href="#categories"><div><small>COMPLETE SOLUTION</small><b>GO SOLAR.<br/><em>LIVE BETTER.</em></b><span>Explore solar products</span><i className="campaign-button">Explore Products →</i></div></a></section>

      <section className="lower-products"><div className="best-sellers"><div className="section-heading"><h2>Best Sellers</h2><a href="#featured">View All <Icon name="arrow" size={18}/></a></div><div className="best-list">{[products[5],products[1],products[2],products[0]].map((p,i)=><a className="best-row" href="#featured" key={p.name}><b className="rank">{i+1}</b><ProductVisual kind={p.kind} compact/><span>{p.name}<strong>{money(p.price)}</strong></span></a>)}</div></div><div className="new-arrivals"><div className="section-heading"><h2>New Arrivals</h2><a href="#featured">View All <Icon name="arrow" size={18}/></a></div><div className="arrival-grid">{products.slice(0,4).map((p)=><ProductCard product={p} add={() => setCart((n)=>n+1)} key={p.name}/>)}</div></div></section>

      <section className="stats-strip">{[["box","7","Products in sitemap"],["user","Residential","Solar solutions"],["check","Commercial","Solar solutions"],["shield","Industrial","Solar solutions"],["check","Agricultural","Solar solutions"]].map(([icon,big,small])=><div className="stat" key={big}><span><Icon name={icon}/></span><b>{big}<small>{small}</small></b></div>)}</section>

      <section className="newsletter"><span className="newsletter-icon">✉</span><div className="newsletter-copy"><h3>Talk to Solarex Energy</h3><p>Ask about solar panels, inverters, batteries, installation and net-metering services.</p><small>Karachi, Pakistan · Call +92 307 2946191</small></div><div className="contact-actions"><a className="primary-button" href="tel:+923072946191">Call our team</a><a className="secondary-button" href="mailto:info@solarexenergy.pk">Email us</a></div></section>

      <section className="brands-section"><h2>Shop by Brand</h2><div><a href="#categories"><ProductVisual kind="battery" compact/> SOLAREX BATTERIES</a><a href="#categories"><ProductVisual kind="inverter" compact/> SOLAREX INVERTERS</a></div></section>
    </main>

    <footer className="site-footer" id="footer"><div className="store-container footer-columns"><div className="footer-about"><Brand/><p>Solar products and energy solutions for homes and businesses in Pakistan.</p></div><div><b>Shop</b><a href="#featured">Featured Products</a><a href="#categories">Batteries</a><a href="#categories">Inverters</a><a href="#deals">Deals</a></div><div><b>Solar Services</b><a href="#categories">Solar Panels</a><a href="#categories">Hybrid Solar</a><a href="#categories">Net Metering</a></div><div><b>Contact</b><a href="tel:+923072946191">+92 307 2946191</a><a href="mailto:info@solarexenergy.pk">info@solarexenergy.pk</a></div></div><div className="store-container footer-bottom"><span>© 2026 SOLAREX ENERGY. All rights reserved.</span><div className="payment-methods"><a href="https://shop.solarexenergy.pk/sitemap.xml">Sitemap</a></div></div><a className="whatsapp" href="https://wa.me/923072946191" aria-label="Chat on WhatsApp">◔</a></footer>
  </div>;
}
