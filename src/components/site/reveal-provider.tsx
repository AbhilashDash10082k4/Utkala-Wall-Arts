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
      if (document.querySelector(".hero-bg")) {
        gsap.fromTo(
          ".hero-bg",
          { scale: 1.12, clipPath: "inset(5% 5% 5% 5%)" },
          { scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "power3.out" }
        );
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo("[data-hero-kicker]", { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.75 }, 0.45)
          .fromTo("[data-hero-title]", { y: 70, autoAlpha: 0, clipPath: "inset(0 0 100% 0)" }, { y: 0, autoAlpha: 1, clipPath: "inset(0 0 0% 0)", duration: 1.1 }, 0.62)
          .fromTo("[data-hero-foot]", { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 }, 1.05);
      }

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 46, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        );
      });

      // Scale and dim prior sticky project cards as each next card enters on desktop
      mm.add("(min-width: 701px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".project-card");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.94,
            opacity: 0.72,
            ease: "none",
            scrollTrigger: {
              trigger: next,
              start: "top 85%",
              end: "top 22%",
              scrub: true,
            },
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
