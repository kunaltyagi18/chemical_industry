"use client";

import { ArrowUpRight, ChevronDown, Clock3, Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { company } from "../content";
import { Brand } from "./brand";

export function Header({ catalogue = false }: { catalogue?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const productMenu = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const productButton = useRef<HTMLButtonElement>(null);
  const home = catalogue ? "/" : "#home";
  const homeSection = (section: string) => `${catalogue ? "/" : ""}#${section}`;

  function closeMenus() {
    setMenuOpen(false);
    setProductsOpen(false);
  }

  useEffect(() => {
    const hero = document.querySelector(".hero");
    function updateHeader() {
      const headerBottom = nav.current?.getBoundingClientRect().bottom ?? 0;
      setScrolled(hero ? hero.getBoundingClientRect().bottom <= headerBottom : window.scrollY > 0);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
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
      <header className={`site-header${catalogue || scrolled ? " site-header--scrolled" : ""}`} ref={nav}>
        <div className="site-width nav-inner">
          <div onClick={closeMenus}><Brand href={home} /></div>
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
            <a href={home} onClick={closeMenus}>Home</a>
            <a href={homeSection("about")} onClick={closeMenus}>About</a>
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
                <a href="/products/" aria-current={catalogue ? "page" : undefined} onClick={closeMenus}>Product range</a>
                <a href={homeSection("featured")} onClick={closeMenus}>Featured products</a>
              </div>
            </div>
            <a href={homeSection("industries")} onClick={closeMenus}>Industries</a>
            <a href={homeSection("faq")} onClick={closeMenus}>FAQs</a>
            <a href="#contact" onClick={closeMenus}>Contact</a>
            <a className="button button--white nav-mobile-cta" href="#contact" onClick={closeMenus}><Mail size={16} aria-hidden="true" /> Send an enquiry</a>
          </nav>
          <a className="button nav-cta" href="#contact" onClick={closeMenus}>Send an enquiry <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </header>
    </>
  );
}
