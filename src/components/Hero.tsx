"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { heroPhoto as me, heroWork as work, site } from "@/lib/site";
import Nav from "./Nav";

const left = work.filter((_, i) => i % 2 === 0), right = work.filter((_, i) => i % 2);

/** An endless strip of finished work. The list is drawn twice so the loop has no seam. */
function Strip({ items, move, className, sizes }: { items: typeof work; move: "down" | "up" | "across"; className: string; sizes: string }) {
  return (
    <div data-intro className={`strip strip-${move} ${className}`}>
      <div className="strip-run">
        {[...items, ...items].map((c, i) => {
          const copy = i >= items.length;
          return (
            <Link key={i} href={c.href} aria-label={c.title} aria-hidden={copy} tabIndex={copy ? -1 : undefined} className="strip-card">
              <Image src={c.src} alt="" fill sizes={sizes} className="object-cover" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** Vishal up front, with the work moving past on both sides. On phones it runs in one row above the title. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(true);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from("[data-me]", { yPercent: 104, duration: 1.2, delay: 0.1, ease: "expo.out" });
      gsap.fromTo("[data-back]", { scale: 1.12 }, { scale: 1.03, duration: 3, ease: "power3.out" });
      const scrollTrigger = { start: 0, end: () => innerHeight, scrub: true, invalidateOnRefresh: true };
      gsap.to("[data-stage]", { yPercent: -10, ease: "none", scrollTrigger });
      gsap.to("[data-copy]", { y: () => -innerHeight * 0.3, ease: "none", scrollTrigger });
    });
    // He leans towards the cursor and the wall shifts the other way.
    mm.add(`(hover: hover) and ${MOTION_OK}`, () => {
      const man = gsap.quickTo("[data-man]", "x", { duration: 1.2, ease: "power3.out" }), back = gsap.quickTo("[data-back]", "x", { duration: 1.6, ease: "power3.out" });
      const move = (e: PointerEvent) => { const n = e.clientX / innerWidth - 0.5; man(n * 22); back(n * -30); };
      addEventListener("pointermove", move);
      return () => removeEventListener("pointermove", move);
    });
  }, { scope: root });

  return (
    <header ref={root} data-paused={!playing} className="sticky top-0 flex h-svh min-h-[36rem] flex-col overflow-hidden bg-[#120a08] text-ivory">
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <div data-back className="absolute -inset-x-5 inset-y-0"><Image src="/me/backdrop.webp" alt="" fill preload sizes="(orientation: portrait) 150svh, 105vw" quality={75} className="object-cover opacity-35" /></div>
        <div className="hero-shade absolute inset-0" />
      </div>
      <Nav clear colour="ivory" />

      <div className="relative min-h-0 flex-1 max-lg:portrait:flex max-lg:portrait:flex-col">
        <div data-stage className="absolute inset-0 overflow-hidden max-lg:portrait:relative max-lg:portrait:inset-auto max-lg:portrait:min-h-0 max-lg:portrait:flex-1">
          <Strip items={left} move="down" className="hero-side left-[38%]" sizes="14vw" />
          <Strip items={right} move="up" className="hero-side left-[82.5%]" sizes="14vw" />
          <div data-man className="pointer-events-none absolute inset-0 z-10">
            {/* A cut-out at its final size; its height sets its width. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-me src={me.src} width={me.width} height={me.height} alt={me.alt} fetchPriority="high" className="hero-man absolute bottom-0 w-auto max-w-none" style={{ height: `${me.tall * 100}%`, translate: `${-me.middle * 100}% 0` }} />
          </div>
          <Strip items={work} move="across" className="hero-row" sizes="30vw" />
        </div>

        <div data-copy className="gutter pointer-events-none absolute inset-x-0 bottom-0 z-40 pb-6 max-lg:portrait:static max-lg:portrait:pb-4 max-lg:portrait:pt-4 lg:pb-9">
          <h1 className="display text-[clamp(3.6rem,min(9.4vw,19svh),11rem)] leading-[1.02] max-lg:portrait:text-[clamp(2.7rem,13.4vw,7rem)]">Hi, I’m <br className="max-lg:portrait:hidden" />{site.name}</h1>
          <p data-intro className="display mt-1 text-[clamp(1.35rem,2.5vw,2.75rem)] leading-[1.15] max-lg:portrait:text-[clamp(1.2rem,5.4vw,2.5rem)] landscape:max-w-[12em] lg:mt-4 lg:max-w-[12em]">{site.role}</p>
          <button data-intro type="button" aria-label={playing ? "Pause motion" : "Play motion"} onClick={() => setPlaying(!playing)} className="pointer-events-auto mt-2 -ml-3.5 grid h-11 w-11 cursor-pointer place-items-center hover:bg-ivory/20 motion-reduce:hidden lg:mt-4">
            <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden>{playing ? <path d="M1 0h4v16H1zM9 0h4v16H9z" /> : <path d="M1 0l13 8-13 8z" />}</svg>
          </button>
        </div>
      </div>

      <div className="relative z-40 bg-espresso/90">
        <div data-intro className="gutter flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-5">
          <ul aria-label="What I do" className="grid grid-cols-2 gap-x-6 gap-y-0.5 max-lg:text-base max-sm:gap-x-3 max-sm:text-[.88rem]">{site.services.map((s) => <li key={s}>{s}</li>)}</ul>
          <p className="firm flex flex-wrap gap-x-8 gap-y-1 text-[1.2rem] max-sm:justify-between max-sm:gap-x-3 max-sm:text-[1.05rem] lg:text-[1.3rem]">
            <a href={site.phoneHref} className="underlink">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="underlink">{site.email}</a>
          </p>
          <Link href="/work" className="shrink-0 bg-ivory px-7 py-4 text-center text-espresso transition-colors hover:bg-camel max-lg:py-3">See the work</Link>
        </div>
      </div>
    </header>
  );
}
