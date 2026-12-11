import Image from "next/image";
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, ChevronRight, CircleCheck, CircleHelp, Clock3,
  Diamond, FlaskConical, Mail, MapPin, Mountain, Phone, Plus, Shapes,
} from "lucide-react";
import { Brand } from "./components/brand";
import { CatalogLink, FeaturedProducts, ProductEnquiry, ProductGallery } from "./components/catalog";
import { EnquiryForm } from "./components/enquiry-form";
import { EnquiryRing } from "./components/enquiry-ring";
import { Header } from "./components/header";
import { Motion } from "./components/motion";
import { additionalProducts, company, faqs, groups, mapDirections, mapEmbed, products } from "./content";

const industries = [
  { name: "Paints", image: "/images/featured-coatings.webp", position: "center 61%" },
  { name: "Masterbatch (Dana)", image: "/images/featured-plastics.webp", position: "center 55%" },
  { name: "EVA rubber", image: "/images/featured-rubber.webp", position: "center 52%" },
  { name: "U.F.I. manufacturing", image: "/images/barytes.webp", position: "47% center" },
] as const;

const rangeBadges = [
  { group: "Mineral powders", description: "Barytes, silica and talc", icon: Mountain },
  { group: "Industrial chemicals", description: "Titanium dioxide and more", icon: FlaskConical },
  { group: "Additives & fillers", description: "Stearates, whiteners and fillers", icon: Shapes },
] as const;

const benefits = [
  "Mineral powders, industrial chemicals, and specialty additives",
  "Listed applications across paints, masterbatch, EVA rubber, and U.F.I.",
  "Anatase and rutile titanium dioxide grades listed",
  "Direct contact with our Delhi office",
] as const;

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-overlay" />
          <div className="site-width hero-inner">
            <div className="hero-content">
              <p className="eyebrow eyebrow--light hero-eyebrow">Industrial Chemicals &amp; Minerals</p>
              <h1 id="hero-title">
                <span className="hero-line"><span data-hero-line>Chemicals &amp;</span></span>{" "}
                <span className="hero-line"><span data-hero-line>Minerals for</span></span>{" "}
                <span className="hero-line hero-line--accent"><span data-hero-line>Manufacturing</span></span>
              </h1>
              <p className="hero-description">Mineral powders, industrial chemicals, and additives for paints, masterbatch, EVA rubber, and U.F.I. manufacturing.</p>
              <div className="hero-buttons">
                <a className="button hero-primary" href="#products">Explore Our Products <ArrowRight size={17} aria-hidden="true" /></a>
                <a className="button hero-secondary" href="#contact">Request a Quote</a>
              </div>
            </div>
            <div className="hero-media" aria-hidden="true">
              <picture className="hero-static-picture">
                <source media="(max-width: 640px) and (prefers-reduced-motion: no-preference)" srcSet="/images/hero-lab-mobile-plate.webp" />
                <source media="(max-width: 640px)" srcSet="/images/hero-lab-mobile.webp" />
                <source media="(prefers-reduced-motion: no-preference)" srcSet="/images/hero-lab-plate.webp" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/hero-lab.webp" alt="" width={1672} height={941} fetchPriority="high" />
              </picture>
              <canvas className="hero-canvas" width={1672} height={941} />
            </div>
            <div className="hero-bottom">
              <div className="hero-foot">
                <a href="#about" className="hero-scroll"><ArrowDown size={15} aria-hidden="true" /> About the company</a>
                <span className="hero-credit">Illustrative material samples</span>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section sketch-section" id="about" aria-labelledby="about-heading">
          <div className="section site-width about">
            <div className="about-gallery">
              <figure className="about-image image-shine" data-mask>
                <Image src="/images/industrial-hero.webp" alt="Illustration of an industrial facility with steel silos" fill sizes="(max-width: 800px) 90vw, 650px" />
                <figcaption>Illustrative industrial photograph</figcaption>
              </figure>
              <figure className="about-materials image-shine" data-mask>
                <Image src="/images/company-materials.webp" alt="Industrial material packaging shown on the P.C. Chemicals & Minerals website" fill sizes="(max-width: 800px) 44vw, 320px" />
                <figcaption>Company product photograph</figcaption>
              </figure>
              <div className="about-sample image-shine" data-mask="right" data-mask-delay="0.13">
                <Image src="/images/mineral-hero.webp" alt="Illustrative close-up of a translucent mineral sample" fill sizes="(max-width: 800px) 42vw, 260px" />
              </div>
            </div>
            <div className="about-copy">
              <p className="section-kicker" data-reveal><Diamond aria-hidden="true" size={15} /> About us</p>
              <h2 id="about-heading" data-reveal-heading="section">Industrial materials, traded from Delhi</h2>
              <p className="about-description" data-reveal>P.C. Chemicals &amp; Minerals trades industrial chemicals and minerals from its office on Lawrence Road, Delhi.</p>
              <div className="about-callout" data-reveal>
                <span className="about-callout-icon"><FlaskConical size={25} aria-hidden="true" /></span>
                <strong>Mineral powders, chemicals and additives for manufacturers</strong>
              </div>
              <ul className="about-highlights" aria-label="Materials in our range">
                <li data-reveal><CircleCheck aria-hidden="true" size={19} /> Barytes, silica and talc powders</li>
                <li data-reveal><CircleCheck aria-hidden="true" size={19} /> Anatase and rutile titanium dioxide</li>
              </ul>
              <div className="section-actions" data-reveal>
                <a className="button button--primary" href="#products">Explore the range <ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className="about-phone" href={company.phones[0].href}>
                  <span className="about-phone-icon"><Phone aria-hidden="true" size={17} /></span>
                  <span><small>Call our Delhi office</small><strong>{company.phones[0].label}</strong></span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="range-band" id="material-categories">
          <div className="site-width range-grid">
            {rangeBadges.map(({ group, description, icon: Icon }) => (
              <CatalogLink key={group} group={group}>
                <span className="range-icon"><Icon size={24} aria-hidden="true" /></span>
                <span className="range-copy"><strong>{group}</strong><small>{description}</small></span>
                <span className="range-arrow"><ArrowUpRight size={17} aria-hidden="true" /></span>
              </CatalogLink>
            ))}
          </div>
        </div>

        <section className="section product-gallery" id="products" aria-labelledby="products-heading">
          <div className="site-width">
            <ProductGallery />
          </div>
        </section>

        <section className="section industries sketch-section" id="industries" aria-labelledby="industry-heading">
          <div className="site-width">
            <div className="industries-heading">
              <p className="section-kicker" data-reveal><Diamond aria-hidden="true" size={15} /> Industries we serve</p>
              <h2 id="industry-heading" data-reveal-heading="section">Materials for industrial applications</h2>
            </div>
            <div className="industry-grid">
              {industries.map(({ name, image, position }) => (
                <article className="industry-tile" key={name} data-reveal="industry">
                  <a href="#contact" className="industry-card-link image-shine" aria-label={`Enquire about materials for ${name}`}>
                    <Image src={image} alt="" fill sizes="(max-width: 540px) 92vw, (max-width: 800px) 45vw, 320px" style={{ objectPosition: position }} />
                    <div className="industry-card-copy">
                      <h3>{name}</h3>
                      <span className="industry-card-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
                    </div>
                  </a>
                </article>
              ))}
            </div>
            <div className="industries-footer" data-reveal>
              <a className="text-link" href="#contact">Discuss your material requirements <ArrowUpRight size={16} aria-hidden="true" /></a>
              <p>Application imagery is illustrative.</p>
            </div>
          </div>
        </section>

        <section className="section site-width why" id="why" aria-labelledby="why-heading">
          <div className="why-content">
            <p className="section-kicker" data-reveal><Diamond aria-hidden="true" size={15} /> Why choose us</p>
            <h2 id="why-heading" data-reveal-heading="section">Work directly with our Delhi office</h2>
            <p className="why-description" data-reveal>P.C. Chemicals &amp; Minerals lists a broad range of materials for manufacturing applications, with enquiries handled from its Delhi office.</p>
            <ul className="why-benefits">
              {benefits.map((benefit) => <li key={benefit} data-reveal><CircleCheck aria-hidden="true" size={19} /> {benefit}</li>)}
            </ul>
            <div className="why-stats" data-count-up>
              <div><strong data-count={products.length + additionalProducts.length}>{products.length + additionalProducts.length}</strong><span>Materials listed</span></div>
              <div><strong data-count={groups.length - 1}>{groups.length - 1}</strong><span>Product groups</span></div>
              <div><strong data-count={industries.length}>{industries.length}</strong><span>Industries listed</span></div>
            </div>
          </div>
          <figure className="why-figure">
            <div className="why-gallery">
              <div className="why-stock image-shine" data-mask>
                <Image src="/images/why-stock.webp" alt="Illustrative warehouse with bagged materials" fill sizes="(max-width: 800px) 45vw, 315px" />
              </div>
              <div className="why-packaging image-shine" data-mask data-mask-delay="0.11">
                <Image src="/images/company-materials.webp" alt="Product packaging from the company website" fill sizes="(max-width: 800px) 45vw, 315px" />
              </div>
              <div className="why-sample image-shine" data-mask="right" data-mask-delay="0.18">
                <Image src="/images/why-sample.webp" alt="Illustrative mineral samples being inspected" fill sizes="(max-width: 800px) 45vw, 340px" />
              </div>
              <EnquiryRing placement="why" />
            </div>
            <figcaption>Company packaging and illustrative industrial imagery.</figcaption>
          </figure>
        </section>

        <section className="section featured-section" id="featured" aria-labelledby="featured-heading">
          <div className="site-width">
            <h2 className="sr-only" id="featured-heading">Featured products</h2>
            <FeaturedProducts />
          </div>
        </section>

        <section className="faq-section sketch-section" id="faq" aria-labelledby="faq-heading">
          <div className="section site-width faq">
            <div>
              <p className="eyebrow" data-reveal>FAQs</p>
              <h2 id="faq-heading" data-reveal-heading>Frequently asked questions</h2>
              <a href="#contact" className="text-link" data-reveal><CircleHelp size={19} aria-hidden="true" /> Ask us a question <ChevronRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="faq-items">
              {faqs.map((item, index) => (
                <details name="pc-faq" key={item.question} open={index === 0} data-reveal>
                  <summary>{item.question}<Plus size={20} aria-hidden="true" /></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section site-width" id="contact" aria-labelledby="contact-heading">
          <div className="contact-grid">
            <div className="contact-details">
              <p className="eyebrow" data-reveal>Contact us</p>
              <h2 id="contact-heading" data-reveal-heading>Get in touch</h2>
              <div className="contact-method" data-reveal><span className="icon-box"><Phone size={19} aria-hidden="true" /></span><div><h3>Phone</h3><ul>{company.phones.map((phone) => <li key={phone.href}><a href={phone.href}>{phone.label}</a></li>)}</ul></div></div>
              <div className="contact-method" data-reveal><span className="icon-box"><Mail size={20} aria-hidden="true" /></span><div><h3>Email</h3><a href={`mailto:${company.email}`}>{company.email}</a></div></div>
              <a className="text-link contact-office-link" href="#office" data-reveal><MapPin size={17} aria-hidden="true" /> Find the Delhi office</a>
            </div>
            <EnquiryForm />
          </div>
        </section>

        <section className="section office" id="office" aria-labelledby="office-heading">
          <div className="site-width office-grid">
            <div className="office-copy">
              <p className="section-kicker" data-reveal><Diamond aria-hidden="true" size={15} /> Office location</p>
              <h2 id="office-heading" data-reveal-heading="section">Find us on Lawrence Road</h2>
              <div className="contact-method" data-reveal><span className="icon-box"><MapPin size={20} aria-hidden="true" /></span><div><h3>Office address</h3><address>{company.address}</address></div></div>
              <div className="contact-method" data-reveal><span className="icon-box"><Clock3 size={20} aria-hidden="true" /></span><div><h3>Office hours</h3><p>{company.hours} IST<br />Closed on Sundays</p></div></div>
            </div>
            <div className="map-box" data-reveal>
              <a className="button button--white map-link" href={mapDirections} target="_blank" rel="noreferrer"><MapPin size={16} aria-hidden="true" /> Get directions<span className="sr-only"> (opens in a new tab)</span></a>
              <iframe src={mapEmbed} title="Google Maps showing the P.C. Chemicals & Minerals office address" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="site-footer">
        <div className="footer-photo" aria-hidden="true">
          <Image src="/images/footer-industrial.webp" alt="" fill sizes="100vw" />
        </div>
        <div className="site-width">
          <div className="footer-top">
            <h2 id="footer-heading" data-reveal-heading="section">Let’s talk about your material requirements</h2>
            <EnquiryRing placement="footer" />
          </div>
          <div className="footer-grid">
            <div className="footer-about" data-reveal>
              <Brand footer />
              <p>Industrial chemicals, mineral powders, and additives for manufacturers.</p>
              <div className="footer-shortcuts" role="group" aria-label="Contact shortcuts">
                <a href={company.phones[0].href} aria-label="Call our Delhi office"><Phone size={17} aria-hidden="true" /></a>
                <a href={`mailto:${company.email}`} aria-label="Email P.C. Chemicals & Minerals"><Mail size={17} aria-hidden="true" /></a>
                <a href="#office" aria-label="Find the Delhi office"><MapPin size={17} aria-hidden="true" /></a>
              </div>
            </div>
            <nav className="footer-column" aria-labelledby="footer-links-heading" data-reveal>
              <h3 id="footer-links-heading">Quick links</h3>
              <ul className="footer-link-list">
                <li><a href="#about">About us</a></li>
                <li><a href="#industries">Industries</a></li>
                <li><a href="#products">Our products</a></li>
                <li><a href="#featured">Featured products</a></li>
                <li><a href="#faq">FAQs</a></li>
              </ul>
            </nav>
            <nav className="footer-column" aria-labelledby="footer-products-heading" data-reveal>
              <h3 id="footer-products-heading">Product range</h3>
              <ul className="footer-link-list">
                {products.slice(0, 4).map(({ name }) => (
                  <li key={name}><ProductEnquiry product={name} className="footer-product-link">{name}</ProductEnquiry></li>
                ))}
                <li><a href="/products/">Browse the catalogue</a></li>
              </ul>
            </nav>
            <div className="footer-column footer-contact" data-reveal>
              <h3>Get in touch</h3>
              <address>
                <a href={company.phones[0].href}><Phone size={17} aria-hidden="true" /> <span>{company.phones[0].label}</span></a>
                <a href={`mailto:${company.email}`}><Mail size={17} aria-hidden="true" /> <span>{company.email}</span></a>
                <a href="#office"><MapPin size={17} aria-hidden="true" /> <span>{company.address}</span></a>
              </address>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {company.name}. All rights reserved.</p>
            <a href="#home">Back to top <span><ArrowUp size={16} aria-hidden="true" /></span></a>
          </div>
        </div>
      </footer>
      <Motion />
    </>
  );
}
