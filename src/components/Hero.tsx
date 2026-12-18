"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { palette, swatch } from "@/lib/palette";
import { heroSlides as slides, site } from "@/lib/site";
import Nav from "./Nav";

/** Where the divider settles: raw on the left of it, edit on the right. */
const rest = (i: number) => slides[i].rest ?? 34;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const play = useRef<gsap.core.Timeline | null>(null);
  // The outgoing photo stays underneath, with its divider where it was, while the next one covers it.
  const [view, setView] = useState({ index: 0, prev: -1, prevX: 100 });
  const [x, setX] = useState(rest(0));
  const [cover, setCover] = useState(100);
  const [playing, setPlaying] = useState(true);
  const slide = slides[view.index];

  const go = (i: number) => { if (i !== view.index) setView({ index: i, prev: view.index, prevX: x }); };
  const hold = () => { play.current?.kill(); setCover(100); setPlaying(false); };

  useGSAP(() => {
    if (!matchMedia(MOTION_OK).matches) return;
    const v = { cover: view.prev < 0 ? 100 : 0, x: 100 };
    const draw = () => { setCover(v.cover); setX(v.x); };
    draw();
    play.current = gsap.timeline({ onUpdate: draw })
      .to(v, { cover: 100, duration: view.prev < 0 ? 0.5 : 0.9, ease: "power3.inOut" })
      .to(v, { x: rest(view.index), duration: 1.6, ease: "power3.inOut" }, "+=0.25");
  }, { dependencies: [view.index], revertOnUpdate: true });

  useEffect(() => {
    if (!playing || !matchMedia(MOTION_OK).matches) return;
    const id = setTimeout(() => setView({ index: (view.index + 1) % slides.length, prev: view.index, prevX: rest(view.index) }), 6500);
    return () => clearTimeout(id);
  }, [view.index, playing]);

  return (
    <header ref={root} className="text-ivory transition-colors duration-1000 lg:h-svh lg:min-h-[42rem]" style={swatch(slide.colour)}>
      <Nav clear colour="ivory" />
      <div className="grid h-full lg:grid-cols-[6fr_5fr] lg:grid-rows-[1fr_auto]">
        <div className="gutter pb-8 pt-28 lg:self-center lg:pb-5 lg:pt-20">
          <p data-intro className="mb-3 text-xl">Hi, I’m {site.name}</p>
          <h1 className="display text-[clamp(3rem,6vw,7rem)] leading-[1.18] lg:text-[clamp(3rem,min(6vw,10.5svh),7rem)]">{site.role}</h1>
          <p data-intro className="mt-7 max-w-[44ch] text-xl leading-snug">{site.intro}</p>
          <div data-intro className="mt-6 flex flex-wrap gap-3">
            <Link href="/work" className="bg-ivory px-7 py-4 text-espresso transition-colors hover:bg-camel">See the work</Link>
            <a href={`mailto:${site.email}`} className="border border-ivory px-7 py-4 transition-colors hover:bg-ivory hover:text-espresso">Send me a photo</a>
          </div>
        </div>

        <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="compare h-[68svh] lg:h-full" onPointerDown={hold}>
            {slides.map((s, i) => {
              const now = i === view.index, before = i === view.prev, at = now ? x : view.prevX;
              return (
                <div key={s.title} aria-hidden={!now} className="absolute inset-0" style={{ zIndex: now ? 2 : before ? 1 : 0, opacity: now || before ? 1 : 0, clipPath: now ? `inset(0 0 0 ${100 - cover}%)` : undefined }}>
                  <Image src={s.edit} alt={`${s.title}, finished edit`} fill preload={i === 0} loading={i ? "eager" : undefined} sizes="(min-width:1024px) 46vw, 100vw" className="object-cover" style={{ objectPosition: s.position }} draggable={false} />
                  <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>
                    <Image src={s.raw} alt={`${s.title}, raw photo`} fill preload={i === 0} loading={i ? "eager" : undefined} sizes="(min-width:1024px) 46vw, 100vw" className="object-cover" style={{ objectPosition: s.position }} draggable={false} />
                  </div>
                  <span aria-hidden className="absolute inset-y-0 w-px bg-ivory" style={{ left: `${at}%` }} />
                </div>
              );
            })}
            <div aria-hidden className="hero-shade pointer-events-none absolute inset-0 z-[3]" />
            <span aria-hidden className="pointer-events-none absolute top-1/2 z-[4] grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory text-espresso" style={{ left: `${x}%`, opacity: x > 96 ? 0 : 1 }}>
              <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 1 1 6l5 5M16 1l5 5-5 5" /></svg>
            </span>
            <input type="range" min={0} max={100} step={0.5} value={x} onChange={(e) => { hold(); setX(+e.target.value); }} className="z-[5]" aria-label={`${slide.title}: slide between the raw photo and the finished edit`} />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] flex flex-wrap items-end justify-between gap-4 p-5 text-ivory lg:p-8">
            <p>Raw to finished<br /><Link href="/retouching" className="underlink pointer-events-auto">{slide.title}</Link></p>
            <div role="group" aria-label="Choose a photo" className="pointer-events-auto flex items-end gap-1.5">
              {slides.map((s, i) => (
                <button key={s.title} type="button" aria-label={`Show ${s.title}`} aria-pressed={i === view.index} onClick={() => { go(i); setPlaying(false); }} className="group flex h-14 cursor-pointer items-end">
                  <span className="block h-7 w-8 border border-ivory/80 transition-[height] duration-500 group-hover:h-10 group-aria-pressed:h-14" style={{ backgroundColor: palette[s.colour].hex }} />
                </button>
              ))}
              <button type="button" aria-label={playing ? "Pause photos" : "Play photos"} onClick={() => setPlaying(!playing)} className="grid h-11 w-11 cursor-pointer place-items-center hover:bg-ivory/20">
                <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden>{playing ? <path d="M1 0h4v16H1zM9 0h4v16H9z" /> : <path d="M1 0l13 8-13 8z" />}</svg>
              </button>
            </div>
          </div>
        </div>

        <div data-intro className="gutter grid gap-x-8 gap-y-7 pb-12 pt-10 sm:grid-cols-2 lg:pb-9 lg:pt-0">
          <div>
            <h2 className="mb-1 opacity-80">What I do</h2>
            <ul>{site.services.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h2 className="mb-1 opacity-80">Call or write</h2>
            <p className="firm text-[1.3rem] leading-relaxed">
              <a href={site.phoneHref} className="underlink">{site.phone}</a><br />
              <a href={`mailto:${site.email}`} className="underlink">{site.email}</a>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
