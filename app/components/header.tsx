"use client";

import { ChevronDown, Clock3, Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { company } from "../content";
import { Brand } from "./brand";

const productLinks = [
  { label: "Product range", href: "#products" },
  { label: "Featured products", href: "#featured" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const productMenu = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const productButton = useRef<HTMLButtonElement>(null);

  function closeMenus() {
    setMenuOpen(false);
    setProductsOpen(false);
  }

  useEffect(() => {
    function updateHeader() {
      setScrolled(window.scrollY > 52);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 960px)");

    function handlePointer(event: PointerEvent) {
      const target = event.target as Node;
      if (!nav.current?.contains(target)) closeMenus();
      if (!productMenu.current?.contains(target)) setProductsOpen(false);
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (productsOpen) {
        setProductsOpen(false);
        productButton.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", closeMenus);
    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", closeMenus);
    };
  }, [menuOpen, productsOpen]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="topbar" id="home">
        <div className="site-width topbar-inner">
          <span className="topbar-hours"><Clock3 aria-hidden="true" size={14} /> {company.hours} IST</span>
          <div className="topbar-contact">
            <a href={`mailto:${company.email}`}><Mail aria-hidden="true" size={14} /> {company.email}</a>
            <a href={company.phones[0].href}><Phone aria-hidden="true" size={13} /> {company.phones[0].label}</a>
          </div>
        </div>
      </div>
      <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`} ref={nav}>
        <div className="site-width nav-inner">
          <div onClick={closeMenus}><Brand /></div>
          <button
            type="button"
            className="mobile-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => { setMenuOpen(!menuOpen); setProductsOpen(false); }}
            ref={menuButton}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          <nav className={`nav-links${menuOpen ? " nav-links--open" : ""}`} id="site-navigation" aria-label="Main navigation" data-lenis-prevent>
            <a className="nav-mobile-home" href="#home" onClick={closeMenus}>Home</a>
            <a href="#about" onClick={closeMenus}>About</a>
            <div className="nav-products" ref={productMenu}>
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-controls="product-navigation"
                ref={productButton}
                onClick={() => setProductsOpen(!productsOpen)}
              >
                Products <ChevronDown aria-hidden="true" size={15} />
              </button>
              <div className="nav-dropdown" id="product-navigation" hidden={!productsOpen}>
                {productLinks.map((link) => <a key={link.href} href={link.href} onClick={closeMenus}>{link.label}</a>)}
              </div>
            </div>
            <a href="#industries" onClick={closeMenus}>Industries</a>
            <a href="#faq" onClick={closeMenus}>FAQs</a>
            <a href="#contact" onClick={closeMenus}>Contact</a>
            <a className="button button--white nav-mobile-cta" href="#contact" onClick={closeMenus}><Mail size={16} aria-hidden="true" /> Send an enquiry</a>
          </nav>
          <a className="button button--white nav-cta" href="#contact" onClick={closeMenus}><Mail size={16} aria-hidden="true" /> Send an enquiry</a>
        </div>
      </header>
    </>
  );
}
