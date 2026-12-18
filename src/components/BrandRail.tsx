"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import { swatch } from "@/lib/palette";
import { projects } from "@/lib/site";

const rail = ["cravery", "soma", "aek", "kosaraju", "mars-and-venus", "modern-muse"].map((s) => projects.find((p) => p.slug === s)!);
const shape = ["lg:h-[78%] lg:self-end", "lg:h-[88%]", "lg:h-[70%] lg:self-end", "lg:h-[84%]", "lg:h-[76%] lg:self-end", "lg:h-[86%]"];

/** Scrolling down moves you sideways through the brands. On phones it is a plain swipe row. */
export default function BrandRail() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = section.current!, t = track.current!;
      el.classList.add("is-driven");
      const distance = () => Math.max(0, t.scrollWidth - innerWidth);
      const size = () => { el.style.height = `${innerHeight + distance()}px`; };
      size();
      ScrollTrigger.addEventListener("refreshInit", size);
      const slide = gsap.to(t, { x: () => -distance(), ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>("[data-pane] img", t).forEach((img) =>
        gsap.fromTo(img, { xPercent: -7, scale: 1.18 }, { xPercent: 7, scale: 1.18, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: slide, start: "left right", end: "right left", scrub: true } }));
      return () => { ScrollTrigger.removeEventListener("refreshInit", size); el.classList.remove("is-driven"); el.style.height = ""; };
    });
  }, { scope: section });

  return (
    <section ref={section} aria-labelledby="brands" className="bg-ivory">
      <div className="sticky top-0 overflow-hidden py-16 lg:h-svh lg:py-0">
        <div ref={track} className="track gutter gap-4 lg:h-full lg:gap-8 lg:py-[9svh]">
          <div className="flex w-[80vw] flex-col justify-between gap-8 sm:w-[46vw] lg:w-[34vw]">
            <h2 id="brands" className="display text-[clamp(3rem,7vw,7.5rem)]">Brands I have worked with</h2>
            <p className="max-w-[26ch] text-xl">Restaurants, jewellers and fashion labels. <Link href="/work" className="underlink">See all {projects.length} projects</Link></p>
          </div>
          {rail.map((p, i) => (
            <Link key={p.slug} data-pane href={`/work/${p.slug}`} style={swatch(p.colour)} className={`flex w-[72vw] flex-col sm:w-[40vw] lg:w-[27vw] ${shape[i]}`}>
              <span className="relative block min-h-0 overflow-hidden max-lg:aspect-[4/5] lg:flex-1"><Image src={p.cover.src} alt="" fill sizes="(min-width:1024px) 32vw, 72vw" className="object-cover" /></span>
              <span className="block p-5"><span className="display block text-[clamp(1.75rem,2.8vw,2.75rem)]">{p.title}</span><span className="mt-1 block text-base">{p.kind}</span></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
