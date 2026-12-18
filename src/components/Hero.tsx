"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { heroPhoto as me, heroWork as work, site } from "@/lib/site";
import Nav from "./Nav";

/** Vishal's collage fills the screen, with a row of work moving past below it, above the title. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(true);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from("[data-me]", { scale: 1.06, duration: 2.2, ease: "power3.out" });
      gsap.to("[data-stage]", { yPercent: 8, ease: "none", scrollTrigger: { start: 0, end: () => innerHeight, scrub: true, invalidateOnRefresh: true } });
    });
  }, { scope: root });

  return (
    <header ref={root} data-paused={!playing} className="sticky top-0 flex h-svh min-h-[36rem] flex-col overflow-hidden bg-espresso text-ivory">
      <Nav clear colour="ivory" />

      <div className="relative min-h-0 flex-1 overflow-hidden bg-[#d9cabb]">
        <div data-stage className="absolute inset-0 max-lg:portrait:top-[3.9rem]">
          <Image data-me src={me.src} alt={me.alt} fill preload sizes="(orientation: portrait) 125svh, 100vw" quality={75} className="origin-top object-cover object-top" />
        </div>
      </div>

      {/* The list is drawn twice so the loop has no seam. */}
      <div data-intro className="strip relative z-10 h-[calc(8vw+.6rem)] shrink-0 pt-[.6rem] max-lg:portrait:h-[clamp(5.5rem,14svh,12rem)]">
        <div className="strip-run">
          {[...work, ...work].map((c, i) => {
            const copy = i >= work.length;
            return (
              <Link key={i} href={c.href} aria-label={c.title} aria-hidden={copy} tabIndex={copy ? -1 : undefined} className="strip-card">
                <Image src={c.src} alt="" fill sizes="(orientation: portrait) 30vw, 12vw" className="object-cover" />
              </Link>
            );
          })}
        </div>
      </div>

      <div className="gutter relative z-10 flex shrink-0 flex-col gap-3 bg-espresso pb-4 pt-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pb-3 lg:pt-4">
        <div className="relative">
          <h1 className="display whitespace-nowrap text-[clamp(2.7rem,13.4vw,7rem)] landscape:text-[clamp(2.75rem,4vw,5rem)]">Hi, I’m {site.name}</h1>
          <p data-intro className="display mt-1 whitespace-nowrap text-[clamp(1.2rem,5.4vw,2.5rem)] leading-[1.2] landscape:text-[clamp(1.2rem,1.5vw,1.85rem)]">{site.role}</p>
          <button data-intro type="button" aria-label={playing ? "Pause motion" : "Play motion"} onClick={() => setPlaying(!playing)} className="absolute -right-3.5 top-1 grid h-11 w-11 cursor-pointer place-items-center hover:bg-ivory/20 motion-reduce:hidden lg:-right-14">
            <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden>{playing ? <path d="M1 0h4v16H1zM9 0h4v16H9z" /> : <path d="M1 0l13 8-13 8z" />}</svg>
          </button>
        </div>
        <ul data-intro aria-label="What I do" className="grid grid-cols-2 gap-x-6 gap-y-0.5 max-lg:text-base lg:whitespace-nowrap lg:text-base max-sm:gap-x-3 max-sm:text-[.88rem] lg:grid-cols-[auto_auto] lg:max-xl:hidden">{site.services.map((s) => <li key={s}>{s}</li>)}</ul>
        <p data-intro className="firm flex flex-wrap gap-x-8 gap-y-1 text-[1.2rem] max-sm:justify-between max-sm:gap-x-3 max-sm:text-[1.05rem] lg:flex-col lg:items-start lg:text-[1.15rem]">
          <a href={site.phoneHref} className="underlink">{site.phone}</a>
          <a href={`mailto:${site.email}`} className="underlink">{site.email}</a>
        </p>
        <Link data-intro href="/work" className="shrink-0 bg-ivory px-7 py-3.5 text-center text-espresso transition-colors hover:bg-camel max-lg:py-3">See the work</Link>
      </div>
    </header>
  );
}
