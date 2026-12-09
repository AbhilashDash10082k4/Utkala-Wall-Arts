"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function RevealProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Hero sequence: photograph reveal -> nav -> headline by line -> supporting copy & CTA
      if (document.querySelector(".hero-bg")) {
        gsap.from(".hero-bg", { scale: 1.1, clipPath: "inset(4% 4% 4% 4%)", duration: 1.5, ease: "power3.out" });
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hero-nav]", { y: -14, opacity: 0, duration: 0.7 }, 0.1)
          .from("[data-hero-kicker]", { y: 18, opacity: 0, duration: 0.65 }, 0.25)
          .from(".hero-line", { yPercent: 100, opacity: 0, duration: 0.9, stagger: 0.14 }, 0.35)
          .from("[data-hero-foot]", { y: 20, opacity: 0, duration: 0.7 }, 0.7);
      }

      // About: split reveal + text stagger
      if (document.querySelector("[data-about-left]")) {
        gsap.from("[data-about-left]", {
          x: -24,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-about-left]", start: "top 85%", once: true },
        });
        gsap.from("[data-about-right] > *", {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-about-right]", start: "top 85%", once: true },
        });
      }

      // Process: line draw + step reveal
      if (document.querySelector("[data-process-line]")) {
        gsap.from("[data-process-line]", {
          scaleX: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: "[data-process-line]", start: "top 85%", once: true },
        });
        gsap.from("[data-process-step]", {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-process-line]", start: "top 85%", once: true },
        });
      }

      // Portfolio & collection staggered card reveal
      gsap.utils.toArray<HTMLElement>("[data-stagger-grid]").forEach((grid) => {
        gsap.from(grid.children, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: grid, start: "top 86%", once: true },
        });
      });

      // Subtle image reveal + CTA reveal + generic reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal-image]").forEach((el) => {
        gsap.from(el, {
          scale: 1.05,
          clipPath: "inset(6% 0% 6% 0%)",
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".reveal, [data-cta]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Featured project cards: scroll-pinned stack on desktop fine-pointer viewports only
      mm.add("(min-width: 701px) and (hover: hover) and (pointer: fine)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".project-card");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.94,
            opacity: 0.68,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top 85%", end: "top 22%", scrub: true },
          });
        });
      });
    });

    ScrollTrigger.refresh();
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [pathname]);

  return <>{children}</>;
}
