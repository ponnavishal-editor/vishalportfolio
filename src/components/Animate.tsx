"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, ScrollTrigger, SplitText, MOTION_OK } from "@/lib/gsap";

/**
 * Wraps a page and animates what is inside it:
 *   .display        headings rise line by line
 *   [data-intro]    fades up on page load
 *   [data-rise]     fades up on scroll
 *   [data-reveal]   uncovers from the bottom on scroll
 *   [data-parallax] the image inside drifts as you scroll
 */
export default function Animate({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP((_, contextSafe) => {
    const all = <T extends Element>(q: string) => gsap.utils.toArray<T>(q, root.current);
    const mm = gsap.matchMedia();
    let alive = true;

    mm.add(MOTION_OK, () => {
      gsap.fromTo(all("[data-intro]"), { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.9, delay: 0.35, stagger: 0.09, ease: "power3.out" });

      const rise = all("[data-rise]:not(footer *)");
      if (rise.length) {
        gsap.set(rise, { opacity: 0, y: 48 });
        ScrollTrigger.batch(rise, { start: "top 90%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", clearProps: "transform" }) });
      }

      // The footer row sits at the very end of the page, so the footer itself is the trigger.
      all("footer").forEach((footer) =>
        gsap.from(footer.querySelectorAll("[data-rise]"), { opacity: 0, y: 32, duration: 0.9, delay: 0.2, ease: "power3.out", scrollTrigger: { trigger: footer, start: "top 88%", once: true } }));

      const reveal = all("[data-reveal]");
      if (reveal.length) {
        gsap.set(reveal, { clipPath: "inset(100% 0% 0% 0%)" });
        ScrollTrigger.batch(reveal, { start: "top 92%", once: true, onEnter: (els) => gsap.to(els, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, stagger: 0.09, ease: "expo.out", clearProps: "clipPath" }) });
      }

      all<HTMLElement>("[data-parallax]").forEach((box) =>
        gsap.fromTo(box.querySelectorAll("img"), { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: box, start: "top bottom", end: "bottom top", scrub: true } }));
    });

    // Split headings only once the webfont is in, or the line breaks would be wrong.
    document.fonts.ready.then(contextSafe!(() => {
      if (!alive || !root.current) return;
      const heads = all<HTMLElement>("h1.display, h2.display, footer .display");
      if (!matchMedia(MOTION_OK).matches) return;
      heads.forEach((h) => {
        const split = SplitText.create(h, { type: "lines", mask: "lines", linesClass: "line" });
        gsap.set(h, { visibility: "visible" });
        gsap.from(split.lines, {
          yPercent: 115, duration: 1.1, stagger: 0.09, ease: "expo.out",
          scrollTrigger: h.tagName === "H1" ? undefined : { trigger: h, start: "top 92%", once: true },
          onComplete: () => split.revert(),
        });
      });
    }));

    return () => { alive = false; mm.revert(); };
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}
