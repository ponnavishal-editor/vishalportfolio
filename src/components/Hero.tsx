"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { heroSlides as slides, site } from "@/lib/site";
import Nav from "./Nav";

const src = (id: string, kind: "wide" | "tall") => `/work/hero/${id}-${kind}.webp`;

/** One finished picture at a time, full screen. The next rises over it with a curved edge. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [view, setView] = useState({ index: 0, prev: -1 });
  const [playing, setPlaying] = useState(true);
  const go = (i: number) => { setPlaying(false); if (i !== view.index) setView({ index: i, prev: view.index }); };

  useEffect(() => {
    if (!playing || !matchMedia(MOTION_OK).matches) return;
    // Holds its place while the page covers the hero.
    const id = setInterval(() => { if (scrollY < innerHeight * 0.7 && !document.hidden) setView((v) => ({ index: (v.index + 1) % slides.length, prev: v.index })); }, 6000);
    return () => clearInterval(id);
  }, [playing, view.index]);

  useGSAP(() => {
    if (!matchMedia(MOTION_OK).matches) return;
    const now = `[data-slide="${view.index}"]`, old = `[data-slide="${view.prev}"]`;
    gsap.fromTo(`${now} [data-zoom]`, { scale: 1.22 }, { scale: 1.04, duration: 7.5, ease: "power2.out" });
    if (view.prev < 0) return;
    gsap.fromTo(now, { clipPath: "ellipse(70% 0% at 50% 100%)" }, { clipPath: "ellipse(130% 118% at 50% 100%)", duration: 1.5, ease: "power3.inOut", clearProps: "clipPath" });
    gsap.fromTo(old, { yPercent: 0 }, { yPercent: -14, duration: 1.5, ease: "power3.inOut", clearProps: "transform" });
    gsap.from("[data-title]", { yPercent: 110, duration: 0.8, delay: 0.7, ease: "expo.out" });
  }, { dependencies: [view], scope: root, revertOnUpdate: true });

  useGSAP((_, contextSafe) => {
    const mm = gsap.matchMedia();
    // The next section slides over while picture and words leave at different speeds.
    mm.add(MOTION_OK, () => {
      const scrollTrigger = { start: 0, end: () => innerHeight, scrub: true, invalidateOnRefresh: true };
      gsap.to("[data-photos]", { yPercent: -14, ease: "none", scrollTrigger });
      gsap.to("[data-copy]", { y: () => -innerHeight * 0.42, ease: "none", scrollTrigger });
    });
    // The picture leans towards the cursor.
    mm.add(`(hover: hover) and ${MOTION_OK}`, () => {
      const x = gsap.quickTo("[data-lean]", "xPercent", { duration: 1.4, ease: "power3.out" }), y = gsap.quickTo("[data-lean]", "yPercent", { duration: 1.4, ease: "power3.out" });
      const move = contextSafe!((e: PointerEvent) => { x((0.5 - e.clientX / innerWidth) * 2.4); y((0.5 - e.clientY / innerHeight) * 2.4); });
      addEventListener("pointermove", move);
      return () => removeEventListener("pointermove", move);
    });
  }, { scope: root });

  return (
    <header ref={root} className="sticky top-0 h-svh min-h-[38rem] overflow-hidden bg-espresso text-ivory">
      <div data-photos className="absolute inset-0 max-lg:portrait:bottom-[26%]">
        <div data-lean className="absolute -inset-[2.5%]">
          {slides.map((s, i) => (
            <div key={s.id} data-slide={i} aria-hidden={i !== view.index} className="absolute inset-0 overflow-hidden" style={{ zIndex: i === view.index ? 2 : i === view.prev ? 1 : 0, visibility: i === view.index || i === view.prev ? "visible" : "hidden" }}>
              <div data-zoom className="absolute inset-0">
                <picture>
                  <source media="(orientation: portrait)" srcSet={src(s.id, "tall")} />
                  {/* Art-directed crops, already sized and compressed by the import script. */}
                  <img src={src(s.id, "wide")} alt={s.title} fetchPriority={i ? "low" : "high"} className="h-full w-full object-cover" />
                </picture>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="hero-veil pointer-events-none absolute inset-0" />
      <Nav clear colour="ivory" />

      <div data-copy className="gutter absolute inset-x-0 bottom-0 pb-7 lg:pb-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p data-intro className="display mb-1 text-[clamp(1.9rem,3.2vw,3.5rem)]">Hi, I’m {site.name}</p>
            <h1 className="display text-[clamp(2.9rem,min(5.6vw,10svh),7rem)] leading-[1.16] lg:max-w-[9.5em]">{site.role}</h1>
          </div>
          <div data-intro className="shrink-0 lg:pb-4">
            <p className="mb-3 overflow-hidden max-lg:hidden"><span data-title className="block">{slides[view.index].title}</span></p>
            <div role="group" aria-label="Choose a picture" className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button key={s.id} type="button" aria-label={`Show ${s.title}`} aria-pressed={i === view.index} onClick={() => go(i)} className="relative h-14 w-11 cursor-pointer overflow-hidden opacity-70 outline-offset-2 outline-ivory transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:outline aria-pressed:outline-1 lg:h-[5.5rem] lg:w-16">
                  <Image src={src(s.id, "tall")} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
              <button type="button" aria-label={playing ? "Pause pictures" : "Play pictures"} onClick={() => setPlaying(!playing)} className="grid h-11 w-11 cursor-pointer place-items-center hover:bg-ivory/20 motion-reduce:hidden">
                <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden>{playing ? <path d="M1 0h4v16H1zM9 0h4v16H9z" /> : <path d="M1 0l13 8-13 8z" />}</svg>
              </button>
            </div>
          </div>
        </div>

        <div data-intro className="mt-6 flex flex-col gap-5 border-t border-ivory/40 pt-5 lg:mt-7 lg:flex-row lg:items-center lg:justify-between">
          <ul aria-label="What I do" className="grid grid-cols-2 gap-x-6 gap-y-0.5 max-lg:text-base">{site.services.map((s) => <li key={s}>{s}</li>)}</ul>
          <p className="firm flex flex-wrap gap-x-8 gap-y-1 text-[1.2rem] lg:text-[1.3rem]">
            <a href={site.phoneHref} className="underlink">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="underlink">{site.email}</a>
          </p>
          <Link href="/work" className="bg-ivory px-7 py-4 text-center text-espresso transition-colors hover:bg-camel">See the work</Link>
        </div>
      </div>
    </header>
  );
}
