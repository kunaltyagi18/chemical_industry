"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { setupHeroScene } from "./hero-scene";

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const media = gsap.matchMedia();

    const hero = document.querySelector<HTMLElement>(".hero");
    if (hero) {
      media.add("(max-width: 640px) and (prefers-reduced-motion: no-preference)", () => setupHeroScene(hero, true));
      media.add("(width > 640px) and (prefers-reduced-motion: no-preference)", () => setupHeroScene(hero, false));
    }

    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
      const anchorEase = gsap.parseEase("power2.inOut");
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);

      function stopSmoothScroll() {
        if (lenis.isScrolling === "smooth") lenis.scrollTo(window.scrollY, { immediate: true });
      }

      function followAnchor(event: MouseEvent) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (!(event.target instanceof Element)) return;

        const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]:not([download])');
        if (!link || (link.target && link.target !== "_self")) return;

        const target = document.getElementById(link.hash.slice(1));
        if (!target) return;

        event.preventDefault();
        stopSmoothScroll();
        if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        const scrollPadding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        lenis.scrollTo(window.scrollY + target.getBoundingClientRect().top - scrollPadding, {
          duration: 0.95,
          easing: anchorEase,
        });
      }

      window.addEventListener("click", followAnchor);
      window.addEventListener("popstate", stopSmoothScroll);

      if (!window.location.hash && window.scrollY < 40) {
        gsap.timeline({ defaults: { ease: "power3.out" } })
          .from(".hero-eyebrow", { opacity: 0, y: 10, duration: 0.38, clearProps: "opacity,transform" })
          .from("[data-hero-line]", { yPercent: 108, duration: 0.7, stagger: 0.1, clearProps: "transform" }, "-=0.13")
          .from(".hero-description", { opacity: 0, y: 14, duration: 0.46, clearProps: "opacity,transform" }, "-=0.23")
          .from(".hero-buttons > a", { opacity: 0, y: 12, duration: 0.42, stagger: 0.07, clearProps: "opacity,transform" }, "-=0.19")
          .from(".hero-bottom", { opacity: 0, y: 8, duration: 0.41, clearProps: "opacity,transform" }, "-=0.24");
      }

      const belowViewport = (element: HTMLElement) => element.getBoundingClientRect().top >= window.innerHeight;
      const headings = gsap.utils.toArray<HTMLElement>("[data-reveal-heading]").filter(belowViewport);
      const splits = headings.map((heading) => SplitText.create(heading, {
        type: "words,lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          const sectionHeading = heading.dataset.revealHeading === "section";
          return gsap.from(self.words, {
            yPercent: sectionHeading ? 28 : 72,
            opacity: 0,
            duration: sectionHeading ? 0.76 : 0.67,
            stagger: sectionHeading ? 0.06 : 0.043,
            ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 91%", once: true },
            onComplete: () => self.revert(),
          });
        },
      }));

      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]").filter(belowViewport);
      if (items.length) {
        const showItems = context.add("revealItems", (batch: HTMLElement[]) => {
          const industryCards = batch[0]?.dataset.reveal === "industry";
          return gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: industryCards ? 0.82 : 0.61,
            stagger: industryCards ? 0.12 : 0.08,
            ease: "power3.out",
            clearProps: "opacity,transform",
          });
        });

        gsap.set(items, { opacity: 0, y: (_index: number, item: HTMLElement) => item.dataset.reveal === "industry" ? 42 : 24 });
        ScrollTrigger.batch(items, {
          start: "top 95%",
          interval: 0.14,
          batchMax: 5,
          once: true,
          onEnter: (batch) => showItems(batch),
        });
      }

      for (const mask of gsap.utils.toArray<HTMLElement>("[data-mask]").filter(belowViewport)) {
        const edge = mask.dataset.mask === "right" ? "0% 0% 0% 100%" : "0% 100% 0% 0%";
        const reveal = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: Number(mask.dataset.maskDelay ?? 0),
          scrollTrigger: { trigger: mask, start: "top 94%", once: true },
        });
        reveal.fromTo(mask, { clipPath: `inset(${edge})` }, { clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath", duration: 0.88 });
        const photo = mask.querySelector("img");
        if (photo) reveal.from(photo, { scale: 1.13, duration: 1.08, clearProps: "transform" }, 0);
      }

      const counters = gsap.utils.toArray<HTMLElement>("[data-count-up] [data-count]");
      counters.forEach((counter) => {
        const target = Number(counter.dataset.count);
        const count = { value: 0 };
        gsap.fromTo(count, { value: 0 }, {
          value: target,
          duration: 1.35,
          ease: "power2.out",
          snap: { value: 1 },
          onUpdate: () => { counter.textContent = Math.round(count.value).toLocaleString("en-US"); },
          scrollTrigger: { trigger: counter.closest("[data-count-up]"), start: "top 82%", once: true },
        });
      });

      const galleryGrid = document.querySelector<HTMLElement>(".product-gallery-grid");
      let galleryHeight = galleryGrid?.offsetHeight;
      const galleryObserver = new ResizeObserver(() => {
        const height = galleryGrid?.offsetHeight;
        if (height === galleryHeight) return;
        galleryHeight = height;
        ScrollTrigger.refresh(true);
      });
      if (galleryGrid) galleryObserver.observe(galleryGrid);

      return () => {
        galleryObserver.disconnect();
        window.removeEventListener("click", followAnchor);
        window.removeEventListener("popstate", stopSmoothScroll);
        splits.forEach((split) => split.revert());
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, []);

  return null;
}
