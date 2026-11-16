import { ArrowDownRight, ArrowRight, ArrowUpRight, ChevronRight, MapPin, Phone } from "lucide-react";
import { company, faqs, services, steps } from "@/lib/grants4";
import { MobileMenu } from "./mobile-menu";

const navigation = [
  { href: "/services", label: "Services" },
  { href: "/grants", label: "Grants & funding" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
] as const;

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className="brand" href="/" aria-label="Grants4 Home Improvements home">
      <img
        src={light ? "/media/grants4-logo-light.webp" : "/media/grants4-logo.webp"}
        alt="Grants4 Home Improvements"
        width="218"
        height="54"
      />
    </a>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="site-width header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={company.phoneHref} aria-label={"Call " + company.phone}>
            <Phone size={17} aria-hidden />
            <span>{company.phone}</span>
          </a>
          <a className="button button--dark header-quote" href="/contact">
            Get a quote <ArrowUpRight size={17} aria-hidden />
          </a>
          <MobileMenu links={navigation} />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const footerServices = [services[0], services[2], services[3], services[5]];
  return (
    <footer className="site-footer">
      <div className="site-width">
        <div className="footer-grid">
          <div className="footer-intro">
            <Brand light />
            <p>Help choosing home energy upgrades in Birmingham and the West Midlands.</p>
          </div>
          <nav aria-label="Popular services">
            <h2>Popular services</h2>
            {footerServices.map((service) => (
              <a key={service.slug} href={"/services/" + service.slug}>{service.name}</a>
            ))}
            <a href="/services">View all services</a>
          </nav>
          <nav aria-label="Website information">
            <h2>Grants4</h2>
            <a href="/about">About us</a>
            <a href="/grants">Grants & funding</a>
            <a href="/areas">Areas we cover</a>
            <a href="/faq">FAQs</a>
            <a href="/contact">Contact</a>
          </nav>
          <div className="footer-contact">
            <h2>Get in touch</h2>
            <a href={company.phoneHref}><Phone size={16} aria-hidden /> {company.phone}</a>
            <span><MapPin size={17} aria-hidden /> Birmingham, West Midlands</span>
            <a className="footer-quote" href="/contact">Request an assessment <ArrowUpRight size={15} aria-hidden /></a>
          </div>
        </div>
        <div className="footer-legal">
          <p>{company.brand} is a trading name of {company.legalName}. Registered in England and Wales, company no. <a href={company.register}>{company.companyNumber}</a>. Registered office {company.address}.</p>
          <a href="/privacy">Privacy notice</a>
        </div>
      </div>
    </footer>
  );
}

export function Breadcrumb({ items = [] }: { items?: { label: string; href?: string }[] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a>
      {items.map(({ label, href }) => (
        <span key={label}>
          <ChevronRight size={14} aria-hidden />
          {href ? <a href={href}>{label}</a> : <span aria-current="page">{label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function QuoteLink({ label = "Request a free assessment", href = "/contact", dark = false }: {
  label?: string;
  href?: string;
  dark?: boolean;
}) {
  return (
    <a className={"button " + (dark ? "button--dark" : "button--lime")} href={href}>
      {label} <ArrowUpRight size={19} aria-hidden />
    </a>
  );
}

export function FAQList({ count }: { count?: number }) {
  return (
    <div className="faq-list">
      {faqs.slice(0, count ?? faqs.length).map(({ question, answer }) => (
        <details className="faq-item" key={question}>
          <summary>{question}<span className="faq-toggle" aria-hidden /></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function ProcessSteps() {
  return (
    <ol className="process-list">
      {steps.map((step, index) => (
        <li key={step.title}>
          <span className="process-index" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
          <div><h3>{step.title}</h3><p>{step.description}</p></div>
        </li>
      ))}
    </ol>
  );
}

export function Callout({ title = "Ready to talk about your home?", detail = "Tell us what you’d like to improve. We’ll help you work out the next step.", href = "/contact" }: {
  title?: string;
  detail?: string;
  href?: string;
}) {
  return (
    <section className="site-width callout-section">
      <div className="callout">
        <div className="callout-copy">
          <h2>{title}</h2>
          <p>{detail}</p>
        </div>
        <QuoteLink href={href} dark />
        <ArrowDownRight className="callout-watermark" size={260} strokeWidth={0.6} aria-hidden />
      </div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="text-link" href={href}>{children} <ArrowRight size={17} aria-hidden /></a>;
}
