"use client";

import { useEffect } from "react";

const ROOT = "[data-rv-root]";
/** Give up arming elements React hasn't hydrated after this long; they stay visible. */
const HYDRATION_WAIT_MS = 5000;

/**
 * True once React has hydrated this element. The page segment can hydrate after the root
 * layout (where this observer lives), so touching an element's attributes before then
 * would cause a hydration mismatch.
 */
const isHydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));

/**
 * One observer for every <Reveal>, <Stagger> and <SplitWords> on the page.
 *
 * Elements on screen when the page hydrates keep the entrance animation they already
 * played from CSS. Elements further down are "armed" (hidden by CSS) and switched to
 * "in" when they scroll into view, which replays their animation. New content added by
 * client navigation is picked up by a MutationObserver.
 */
export function RevealObserver() {
  useEffect(() => {
    const started = performance.now();
    const pending = new Set<Element>();
    let timer = 0;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-rv", "in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    const flush = () => {
      timer = 0;
      const list = [...pending];
      pending.clear();
      list.forEach(arm);
    };

    function arm(el: Element) {
      const state = el.getAttribute("data-rv");
      if (state === "in") return;
      // Already armed by an earlier run of this effect (Strict Mode, Fast Refresh): watch it again.
      if (state === "armed") {
        io.observe(el);
        return;
      }
      if (!isHydrated(el)) {
        // Not hydrated yet: retry shortly. Its first-paint animation already played, so
        // leaving it alone after the wait is safe.
        if (performance.now() - started > HYDRATION_WAIT_MS) return;
        pending.add(el);
        if (!timer) timer = window.setTimeout(flush, 100);
        return;
      }
      const r = el.getBoundingClientRect();
      // Visible now, already scrolled past, or not laid out (hidden tab/menu): leave as played.
      if (r.top < window.innerHeight || (r.width === 0 && r.height === 0)) {
        el.setAttribute("data-rv", "in");
        return;
      }
      el.setAttribute("data-rv", "armed");
      io.observe(el);
    }

    const scan = (root: ParentNode) => root.querySelectorAll(ROOT).forEach(arm);
    scan(document);

    const mo = new MutationObserver((records) => {
      for (const rec of records) {
        rec.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches(ROOT)) arm(n);
          scan(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
