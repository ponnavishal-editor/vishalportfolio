"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { palette } from "@/lib/palette";
import { slides } from "@/lib/site";
import Nav from "./Nav";

const GlassSlides = dynamic(() => import("./GlassSlides"), { ssr: false });
const slugs = slides.map((s) => s.slug);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const slide = slides[index];

  useEffect(() => {
    if (!playing || !ready || !matchMedia(MOTION_OK).matches) return;
    // Holds its place while the hero is covered by the page.
    const id = setInterval(() => { if (scrollY < innerHeight * 0.8) setIndex((i) => (i + 1) % slides.length); }, 5500);
    return () => clearInterval(id);
  }, [index, playing, ready]);

  // The page slides up over the hero while its layers leave at different speeds.
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const st = { start: 0, end: () => innerHeight, scrub: true, invalidateOnRefresh: true };
      gsap.to("[data-photo]", { yPercent: -12, scale: 1.1, ease: "none", scrollTrigger: st });
      gsap.to("[data-copy]", { y: () => -innerHeight * 0.45, ease: "none", scrollTrigger: st });
    });
  }, { scope: root });

  return (
    <header ref={root} className="sticky top-0 h-svh min-h-[36rem] overflow-hidden bg-oxblood text-ivory">
      <div data-photo className="absolute inset-0">
        <picture className="absolute inset-0">
          <source media="(orientation: portrait)" srcSet={`/work/slides/${slide.slug}-tall.webp`} />
          <img src={`/work/slides/${slide.slug}-wide.webp`} alt={`Finished image for ${slide.title}`} fetchPriority="high" className="h-full w-full object-cover" />
        </picture>
        <GlassSlides slugs={slugs} index={index} onReady={onReady} />
        <div aria-hidden className="shade pointer-events-none absolute inset-0" />
      </div>
      <Nav clear colour="ivory" />
      <div data-copy className="gutter absolute inset-x-0 bottom-0 flex flex-col gap-8 pb-8 lg:flex-row lg:items-end lg:justify-between lg:pb-11">
        <div>
          <h1 className="display max-w-[22ch] text-[clamp(2.7rem,5.4vw,6.25rem)] leading-[1.16]">Retouching and design for food, jewellery and fashion</h1>
          <div data-intro className="mt-8"><Link href="/work" className="inline-block bg-ivory px-7 py-4 text-espresso transition-colors hover:bg-camel">See the work</Link></div>
        </div>
        <div data-intro className="shrink-0">
          <p className="mb-3"><Link href={`/work/${slide.slug}`} className="underlink">{slide.title}</Link></p>
          <div role="group" aria-label="Choose a slide" className="flex items-end gap-1.5">
            {slides.map((s, i) => (
              <button key={s.slug} type="button" aria-label={`Show ${s.title}`} aria-pressed={i === index} onClick={() => { setIndex(i); setPlaying(false); }} className="group flex h-16 cursor-pointer items-end">
                <span className="block h-8 w-9 border border-ivory/70 transition-[height] duration-500 group-hover:h-11 group-aria-pressed:h-16" style={{ backgroundColor: palette[s.colour].hex }} />
              </button>
            ))}
            <button type="button" aria-label={playing ? "Pause slides" : "Play slides"} onClick={() => setPlaying(!playing)} className="ml-1 grid h-11 w-11 cursor-pointer place-items-center hover:bg-ivory/20">
              <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden>{playing ? <path d="M1 0h4v16H1zM9 0h4v16H9z" /> : <path d="M1 0l13 8-13 8z" />}</svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
