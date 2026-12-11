"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronRight, FlaskConical } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { additionalProducts, featuredProducts, groups, products, type Group } from "../content";

export const productEvent = "pc:select-product";
const groupEvent = "pc:select-group";

export function ProductEnquiry({ product, className, children, label }: { product: string; className: string; children: React.ReactNode; label?: string }) {
  return (
    <a href="#contact" className={className} aria-label={label} onClick={() => window.dispatchEvent(new CustomEvent(productEvent, { detail: product }))}>
      {children}
    </a>
  );
}

export function CatalogLink({ group, children }: { group: Group; children: React.ReactNode }) {
  return (
    <a href="#products" data-reveal onClick={() => window.dispatchEvent(new CustomEvent<Group>(groupEvent, { detail: group }))}>
      {children}
    </a>
  );
}

export function Catalog() {
  const [group, setGroup] = useState<Group>("All products");
  const [showAll, setShowAll] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const visibleProducts = showAll
    ? products.filter((product) => group === "All products" || product.group === group)
    : products.slice(0, 4);
  const showAdditional = showAll && group === "All products";

  function toggleCatalogue() {
    setShowAll(!showAll);
    setGroup("All products");
    setExpanded(!showAll);
  }

  useEffect(() => {
    function selectGroup(event: Event) {
      setGroup((event as CustomEvent<Group>).detail);
      setShowAll(true);
    }
    window.addEventListener(groupEvent, selectGroup);
    return () => window.removeEventListener(groupEvent, selectGroup);
  }, []);

  return (
    <>
      <div className="catalog-heading">
        <div className="catalog-intro">
          <h2 id="products-heading" data-reveal-heading>Our products</h2>
          <p data-reveal>Mineral powders, industrial chemicals, and additives for manufacturing. Select a product to start an enquiry.</p>
        </div>
        <button className="button button--outline catalog-toggle" type="button" aria-expanded={showAll} aria-controls="catalogue-view" onClick={toggleCatalogue} data-reveal>
          {showAll ? "Show fewer products" : "View all products"}<ChevronDown size={16} aria-hidden="true" />
        </button>
      </div>
      <div id="catalogue-view">
        {showAll && (
          <div className="catalog-filters" role="group" aria-label="Filter products">
            {groups.map((item) => (
              <button key={item} type="button" aria-pressed={item === group} onClick={() => setGroup(item)}>{item}</button>
            ))}
          </div>
        )}
        <p role="status" className="sr-only">{visibleProducts.length} product cards shown</p>
        <div className="product-grid">
          {visibleProducts.map((product, index) => (
            <article className="product-card" key={product.name} data-reveal style={{ "--card-index": index } as React.CSSProperties}>
              <ProductEnquiry product={product.name} className="product-card-link" label={`Enquire about ${product.name}`}>
                <div className="product-image image-shine">
                  <Image src={product.packImage} alt="" fill sizes="(max-width: 380px) 90vw, (max-width: 800px) 46vw, (max-width: 960px) 30vw, 320px" />
                </div>
                <span className="product-card-action" aria-hidden="true"><ArrowUpRight size={19} /></span>
                <div className="product-body">
                  <h3>{product.name}</h3>
                  <p className="product-note">{product.note}</p>
                </div>
              </ProductEnquiry>
            </article>
          ))}
        </div>
        <div className="catalog-bottom">
          <p>Packaging images are illustrative.</p>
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
