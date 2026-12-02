import { ArrowUpRight, Laptop, Wrench, Building2, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import './company-landing.css';

const services = [
  { icon: Laptop, title: 'Laptop components', description: 'Replacement components and hardware solutions for leading laptop brands.' },
  { icon: Wrench, title: 'Repair services', description: 'Reliable laptop repair solutions and technical assistance.' },
  { icon: Building2, title: 'Business support', description: 'Supporting repair centres, resellers, businesses and individuals across the UAE.' },
];

export default function CompanyLanding() {
  return <div className="company-landing">
    <header className="cl-header cl-wrap">
      <a className="cl-brand" href="/" aria-label="Ghaza Computer home"><img src="/images/ghaza-logo.png" alt="Ghaza Computer" /><span>GHAZA COMPUTER<small>TRADING LLC · UAE</small></span></a>
      <nav aria-label="Main navigation"><a href="#about">About</a><a href="#services">Services</a><a className="cl-nav-contact" href="#contact">Contact us <ArrowUpRight size={15}/></a></nav>
    </header>
    <main>
      <section className="cl-hero" id="about"><div className="cl-wrap cl-hero-inner">
        <div><p className="cl-kicker"><span/> SHARJAH, UNITED ARAB EMIRATES</p><h1>Technology.<br/>Expertise.<br/><em>Reliability.</em></h1><p className="cl-intro">Ghaza Computer Trading LLC specialises in laptop components, repair solutions and technical support for businesses and individuals across the UAE.</p><div className="cl-actions"><a className="cl-primary" href="tel:+971563840130"><Phone size={18}/> Call us</a><a className="cl-secondary" href="https://wa.me/971563840130" target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> WhatsApp <ArrowUpRight size={15}/></a></div></div>
        <div className="cl-visual" aria-hidden="true"><img src="/images/hero-reference-hardware.webp" alt=""/><div className="cl-visual-caption"><span>GHAZA COMPUTER</span><span>Hardware &amp; technical solutions</span></div></div>
      </div></section>
      <section className="cl-wrap cl-services" id="services"><p className="cl-section-label">WHAT WE DO</p><h2>Our expertise</h2><div className="cl-grid">{services.map(({icon: Icon,title,description})=><article key={title}><Icon size={27} strokeWidth={1.7}/><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="cl-contact" id="contact"><div className="cl-wrap cl-contact-inner"><div><p className="cl-section-label">GET IN TOUCH</p><h2>We're here to help.</h2><p>Contact our team or visit our showroom and workshop in Sharjah.</p></div><address><div><MapPin size={21}/><span><strong>Visit us</strong>Second Industrial Street, Industrial Area 2, Sharjah, UAE</span></div><a href="tel:+971563840130"><Phone size={21}/><span><strong>Call us</strong>+971 56 384 0130</span></a><a href="mailto:info@ghazacomp.com"><Mail size={21}/><span><strong>Email us</strong>info@ghazacomp.com</span></a></address></div></section>
    </main>
    <footer className="cl-wrap cl-footer"><span>© {new Date().getFullYear()} Ghaza Computer Trading LLC. All rights reserved.</span><span>Sharjah · United Arab Emirates</span></footer>
  </div>;
}
