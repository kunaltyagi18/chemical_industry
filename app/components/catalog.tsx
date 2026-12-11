"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, Diamond, FlaskConical } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { additionalProducts, featuredProducts, groups, products, type Group } from "../content";

export const productEvent = "pc:select-product";

export function ProductEnquiry({ product, className, children, label }: { product: string; className: string; children: React.ReactNode; label?: string }) {
  return (
    <a href="#contact" className={className} aria-label={label} onClick={() => window.dispatchEvent(new CustomEvent(productEvent, { detail: product }))}>
      {children}
    </a>
  );
}

export function CatalogLink({ group, children }: { group: Group; children: React.ReactNode }) {
  return (
    <Link href={{ pathname: "/products/", query: { group } }} data-reveal>
      {children}
    </Link>
  );
}

function CatalogFilters({ group, onChange }: { group: Group; onChange: (group: Group) => void }) {
  return (
    <div className="catalog-filters" role="group" aria-label="Filter products">
      {groups.map((item) => (
        <button key={item} type="button" aria-pressed={item === group} onClick={() => onChange(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}

export function ProductGallery() {
  const [group, setGroup] = useState<Group>("All products");
  const visibleProducts = group === "All products"
    ? products.slice(0, 4)
    : products.filter((product) => product.group === group);

  return (
    <>
      <div className="product-gallery-heading">
        <p className="section-kicker" data-reveal><Diamond size={15} aria-hidden="true" /> Our products</p>
        <h2 id="products-heading" data-reveal-heading="section">Industrial materials for manufacturing</h2>
      </div>
      <CatalogFilters group={group} onChange={setGroup} />
      <p role="status" className="sr-only">{visibleProducts.length} product cards shown</p>
      <div className="product-gallery-grid">
        {visibleProducts.map((product, index) => (
          <article className="product-tile" key={product.name} data-reveal="industry" style={{ "--card-index": index } as React.CSSProperties}>
            <ProductEnquiry product={product.name} className="product-tile-link" label={`Enquire about ${product.name}`}>
              <div className="product-tile-photo image-shine">
                <Image src={product.image} alt="" fill sizes="(max-width: 540px) 92vw, (max-width: 768px) 44vw, (max-width: 1220px) 22vw, 260px" />
                <span className="product-tile-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
              </div>
              <div className="product-tile-body">
                <span className="product-tile-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="product-tile-name">{product.name}</h3>
                <p className="product-tile-description">{product.note}</p>
              </div>
            </ProductEnquiry>
          </article>
        ))}
      </div>
      <div className="catalog-view-all" data-reveal>
        <Link className="button button--white" href="/products/">View all products <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <p className="product-gallery-note">Product imagery is illustrative.</p>
    </>
  );
}

export function Catalog() {
  const [group, setGroup] = useState<Group>("All products");
  const [expanded, setExpanded] = useState(true);
  const visibleProducts = products.filter((product) => group === "All products" || product.group === group);
  const showAdditional = group === "All products";
  const imageSizes = "(max-width: 640px) 92vw, (max-width: 800px) 45vw, (min-width: 1200px) 520px, 33vw";

  useEffect(() => {
    const requestedGroup = new URLSearchParams(window.location.search).get("group");
    const initialGroup = groups.find((item) => item === requestedGroup);
    if (initialGroup) setGroup(initialGroup);
  }, []);

  return (
    <>
      <div className="catalog-heading">
        <div className="catalog-intro">
          <h1 id="products-heading">Product catalogue</h1>
          <p>Mineral powders, industrial chemicals, and additives for manufacturing. Select a product to start an enquiry.</p>
        </div>
      </div>
      <div>
        <CatalogFilters group={group} onChange={setGroup} />
        <p role="status" className="sr-only">{visibleProducts.length} product cards shown</p>
        <div className="product-grid">
          {visibleProducts.map((product, index) => (
            <article className="product-card" key={product.name} data-reveal="industry" style={{ "--card-index": index } as React.CSSProperties}>
              <ProductEnquiry product={product.name} className="product-card-link" label={`Enquire about ${product.name}`}>
                <div className="product-image image-shine">
                  <Image src={product.image} alt="" fill sizes={imageSizes} />
                </div>
                <div className="product-body">
                  <span className="product-badge" aria-hidden="true"><ArrowUpRight size={23} /></span>
                  <h3>{product.name}</h3>
                  <p className="product-group">{product.group}</p>
                  <p className="product-note">{product.note}</p>
                  <span className="product-card-action">Enquire</span>
                </div>
              </ProductEnquiry>
            </article>
          ))}
        </div>
        <div className="catalog-bottom">
          <p>Product imagery is illustrative.</p>
          {showAdditional && (
            <button className="button button--outline" type="button" aria-expanded={expanded} aria-controls="additional-products" onClick={() => setExpanded(!expanded)}>
              {expanded ? "Hide additional products" : "View additional products"} <ChevronDown size={17} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="additional-products" id="additional-products" hidden={!showAdditional || !expanded}>
          {additionalProducts.map((product) => (
            <ProductEnquiry className="additional-link" key={product} product={product}>
              <FlaskConical size={17} aria-hidden="true" /><span>{product}</span><ChevronRight size={16} aria-hidden="true" />
            </ProductEnquiry>
          ))}
        </div>
      </div>
    </>
  );
}

export function FeaturedProducts() {
  const [active, setActive] = useState(0);
  const [hoveredGrade, setHoveredGrade] = useState<number | null>(null);
  const [focusedGrade, setFocusedGrade] = useState<number | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);
  const imageId = useId();
  const { product, description, grades, images } = featuredProducts[active];
  const expandedGrade = hoveredGrade ?? focusedGrade ?? selectedGrade;

  function selectProduct(index: number) {
    setActive(index);
    setHoveredGrade(null);
    setFocusedGrade(null);
    setSelectedGrade(null);
  }

  return (
    <div className="featured-panel">
      <div className="featured-copy">
        <div className="featured-intro">
          <span className="featured-tag">Featured</span>
          <div className="featured-choices" role="group" aria-label="Select a featured product">
            {featuredProducts.map(({ product: item }, index) => (
              <button className="featured-choice" type="button" key={item.name} aria-pressed={active === index} onClick={() => selectProduct(index)}>
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">Showing {product.name}</p>
        <div className="featured-details" key={product.name}>
          <h3>{product.name}</h3>
          <p className="featured-description">{description}</p>
          <ul className="featured-grades" aria-label="Listed grades">
            {grades.map((grade, index) => (
              <li key={grade}>
                <button
                  className="featured-grade"
                  type="button"
                  aria-controls={`${imageId}-${index}`}
                  aria-pressed={selectedGrade === index}
                  data-previewed={expandedGrade === index}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "touch") setHoveredGrade(index);
                  }}
                  onPointerLeave={() => setHoveredGrade(null)}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible")) setFocusedGrade(index);
                  }}
                  onBlur={() => setFocusedGrade(null)}
                  onClick={() => setSelectedGrade((current) => current === index ? null : index)}
                >
                  {grade}<ChevronRight size={17} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          <div className="featured-actions">
            <ProductEnquiry product={product.name} className="button button--primary">Enquire about this product</ProductEnquiry>
            <a href="#products" className="button button--outline">View product range</a>
          </div>
        </div>
      </div>
      <figure className="featured-gallery">
        <div className="featured-photos" key={product.name} data-expanded={expandedGrade ?? undefined}>
          {images.map(({ src, alt, position }, index) => (
            <div className="featured-image" key={src} id={`${imageId}-${index}`}>
              <Image src={src} alt={alt} fill style={{ objectPosition: position }} sizes="(max-width: 800px) 30vw, (max-width: 1400px) 15vw, 215px" />
            </div>
          ))}
        </div>
        <figcaption>Application imagery is illustrative.</figcaption>
      </figure>
    </div>
  );
}
