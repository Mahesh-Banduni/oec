"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const REVEAL_SELECTOR = ".reveal, .reveal-left, .reveal-right, .reveal-scale";

export default function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let observer: IntersectionObserver | null = null;
    const rafId = window.requestAnimationFrame(() => {
      const main = document.querySelector("main");
      const viewportThreshold = window.innerHeight * 0.92;

      if (!prefersReducedMotion && main) {
        // Progressively enhance below-the-fold sections and grid items
        const sections = main.querySelectorAll(":scope > section");
        sections.forEach((section, sectionIndex) => {
          if (sectionIndex === 0) return;

          const gridItems = section.querySelectorAll<HTMLElement>(
            ".grid > article, .grid > details, .grid > a, .grid > div"
          );

          gridItems.forEach((item, index) => {
            if (item.matches(REVEAL_SELECTOR) || item.closest(REVEAL_SELECTOR)) {
              return;
            }
            const rect = item.getBoundingClientRect();
            if (rect.top >= viewportThreshold) {
              item.classList.add("reveal");
              item.style.setProperty(
                "--reveal-delay",
                `${Math.min((index % 5) * 65, 260)}ms`
              );
            }
          });

          const blocks = section.querySelectorAll<HTMLElement>(
            ":scope > div > div:not(.grid)"
          );
          blocks.forEach((block) => {
            if (
              block.matches(REVEAL_SELECTOR) ||
              block.closest(REVEAL_SELECTOR) ||
              block.querySelector(REVEAL_SELECTOR)
            ) {
              return;
            }
            const rect = block.getBoundingClientRect();
            if (rect.top >= viewportThreshold) {
              block.classList.add("reveal");
            }
          });
        });
      }

      const targets = Array.from(
        document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
      );

      if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
        targets.forEach((el) => el.classList.add("reveal-visible"));
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("reveal-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -36px 0px",
        }
      );

      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < viewportThreshold) {
          el.classList.add("reveal-visible");
        } else {
          observer?.observe(el);
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
