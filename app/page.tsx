import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, BadgeCheck, ClipboardCheck, Leaf, MapPin, Sun } from "lucide-react";
import { Callout, FAQList, ProcessSteps, QuoteLink, TextLink } from "@/components/site-shell";
import { categories } from "@/lib/site-content";
import { businessSchema, StructuredData } from "@/components/structured-data";

export const metadata: Metadata = { alternates: { canonical: "/" } };
const heroSizes = "(max-width: 760px) calc(100vw - max(40px, 8vw)), (max-width: 1424px) 46vw, 642px";

export default function HomePage() {
  return (
    <>
      <StructuredData data={businessSchema()} />
      <section className="site-width home-intro" aria-labelledby="home-title">
        <div className="home-hero">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span /> Birmingham &amp; West Midlands</p>
            <h1 id="home-title">Warmer homes.<br /><em>Smarter energy.</em></h1>
            <p className="hero-description">Manage solar, heating and insulation upgrades for your home. We arrange your free assessment, check your grant eligibility, and manage installation with our certified partners.</p>
            <div className="hero-actions">
              <QuoteLink />
              <a className="hero-secondary" href="#home-upgrades">Explore services <ArrowDown size={16} aria-hidden /></a>
            </div>
          </div>
          <div className="hero-image">
            <picture>
              <source
                type="image/avif"
                srcSet="/media/hero-480.avif 480w, /media/hero-640.avif 640w, /media/hero-960.avif 960w, /media/hero-1440.avif 1440w"
                sizes={heroSizes}
              />
              <img
                src="/media/hero-960.webp"
                srcSet="/media/hero-640.webp 640w, /media/hero-960.webp 960w, /media/hero-1440.webp 1440w"
                sizes={heroSizes}
                alt="A red-brick home with solar panels on its pitched roof"
                width="1440"
                height="1080"
                fetchPriority="high"
              />
            </picture>
            <a className="image-caption" href="/services/solar-panels">
              <span className="image-caption-icon"><Sun size={20} aria-hidden /></span>
              <span>Solar panels &amp; inverters</span>
              <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
        </div>
        <div className="trust-row">
          <div><span><ClipboardCheck size={22} aria-hidden /></span>Free initial assessment</div>
          <div><span><BadgeCheck size={22} aria-hidden /></span>MCS-certified installation partners</div>
          <div><span><MapPin size={22} aria-hidden /></span>Local to the West Midlands</div>
        </div>
      </section>

      <section id="home-upgrades" className="site-width section home-services" aria-labelledby="services-title">
        <div className="section-heading heading-with-link">
          <div>
            <p className="eyebrow">Our services</p>
            <h2 id="services-title">Find the right upgrade.</h2>
          </div>
          <TextLink href="/services">View all services</TextLink>
        </div>
        <div className="category-grid">
          {categories.map(({ id, name, description, image, alt }) => (
            <a className="category-card" key={id} href={id === "ev" ? "/services/ev-charging" : "/services?category=" + id}>
              <div className="card-image"><img src={"/media/" + image + ".webp"} width="640" height="420" loading="lazy" decoding="async" alt={alt} /></div>
              <div className="category-body">
                <div><h3>{name}</h3><p>{description}</p></div>
                <span className="card-arrow"><ArrowUpRight size={19} aria-hidden /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="funding-band" aria-labelledby="funding-title">
        <div className="site-width funding-inner">
          <div className="funding-intro">
            <span className="funding-icon"><Leaf size={22} aria-hidden /></span>
            <p className="eyebrow">Grants &amp; funding</p>
            <h2 id="funding-title">Could you get help with the cost?</h2>
            <p>We’ll check which funding options could help with your upgrade as part of your free assessment.</p>
            <a className="text-link text-link--light" href="/grants">See funding options <ArrowUpRight size={17} aria-hidden /></a>
          </div>
          <div className="funding-options">
            <a href="/grants#heat-pump-funding">
              <div><h3>Heat pump funding</h3><p>Support for eligible heat pump installations.</p></div>
              <ArrowUpRight size={21} aria-hidden />
            </a>
            <a href="/grants#warm-homes-local-grant">
              <div><h3>Warm Homes: Local Grant</h3><p>Council-led support for eligible homes in England.</p></div>
              <ArrowUpRight size={21} aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <section className="site-width section process-section" id="how-it-works" tabIndex={-1} aria-labelledby="process-title">
        <div className="process-photo">
          <img src="/media/consultation.webp" alt="A home energy adviser discussing plans with a homeowner at a kitchen table" width="880" height="740" loading="lazy" decoding="async" />
        </div>
        <div className="process-copy">
          <p className="eyebrow">How it works</p>
          <h2 id="process-title">From first questions to a clear quote.</h2>
          <ProcessSteps />
          <TextLink href="/about">About us</TextLink>
        </div>
      </section>

      <section className="faq-section" aria-labelledby="faq-title">
        <div className="site-width faq-layout">
          <div className="section-heading">
            <p className="eyebrow">FAQs</p>
            <h2 id="faq-title">Questions before you start?</h2>
            <TextLink href="/faq">See all FAQs</TextLink>
          </div>
          <FAQList count={4} />
        </div>
      </section>

      <Callout />
    </>
  );
}
