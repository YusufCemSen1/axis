"use client";

import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const selectors = ".reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-clip";

    function observe() {
      const els = document.querySelectorAll(selectors);

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );

      els.forEach((el) => {
        // If already in viewport on load, show immediately
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add("visible");
        } else {
          observer.observe(el);
        }
      });

      return observer;
    }

    // Small delay to let the DOM settle after hydration
    const t = setTimeout(() => {
      const obs = observe();
      return () => obs.disconnect();
    }, 100);

    return () => clearTimeout(t);
  }, []);
}
