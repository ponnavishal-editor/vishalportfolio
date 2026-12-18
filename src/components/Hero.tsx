"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { heroPhoto as me, heroWork as work, site } from "@/lib/site";
import Nav from "./Nav";

const TURN = Math.PI * 2, step = TURN / work.length;

/** Vishal stands in the middle and the finished work circles round him, behind and in front. Drag to spin it. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  // Angle of the ring, how far it has opened, its speed, and any push left over from a drag.
  const ring = useRef({ spin: 0.35, open: 1, speed: 1, push: 0, held: false, moved: 0, x: 0 });
  const [playing, setPlaying] = useState(true);

  // Places the cards on the ring.
  useGSAP(() => {
    const el = stage.current!, r = ring.current;
    const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el);
    let w = 0, h = 0, cx = 0, radius = 0, tall = [0, 0, 0, 0];
    const place = () => cards.forEach((card, i) => {
      const a = i * step + r.spin, near = Math.cos(a), k = (near + 1) / 2;
      const x = cx + Math.sin(a) * radius * r.open, y = h * (tall[2] + near * tall[3] * r.open);
      card.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(Math.sin(a) * 7).toFixed(2)}deg) scale(${(0.6 + k * 0.4).toFixed(3)})`;
      card.style.zIndex = String(near > 0 ? 20 + Math.round(near * 9) : 1 + Math.round(k * 9));
      card.style.filter = `brightness(${(0.62 + k * 0.38).toFixed(2)})`;
    });
    const measure = () => {
      w = el.clientWidth; h = el.clientHeight;
      tall = getComputedStyle(el).getPropertyValue("--ring").trim().split(" ").map(Number);
      cx = w * tall[0]; radius = w * tall[1];
      place();
    };
    measure();
    gsap.set(cards, { autoAlpha: 1 });
    const watch = new ResizeObserver(measure);
    watch.observe(el);

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from(r, { open: 0, spin: -1.6, duration: 2, delay: 0.5, ease: "expo.out" });
      gsap.from("[data-me]", { yPercent: 104, duration: 1.2, delay: 0.1, ease: "expo.out" });
      gsap.fromTo("[data-back]", { scale: 1.12 }, { scale: 1.03, duration: 3, ease: "power3.out" });
      const scrollTrigger = { start: 0, end: () => innerHeight, scrub: true, invalidateOnRefresh: true };
      gsap.to("[data-stage]", { yPercent: -10, ease: "none", scrollTrigger });
      gsap.to("[data-copy]", { y: () => -innerHeight * 0.3, ease: "none", scrollTrigger });
    });
    const tick = (_: number, ms: number) => {
      if (scrollY > innerHeight) return;
      if (!r.held) { r.spin += (ms / 1000) * 0.16 * r.speed + r.push; r.push *= 0.94; }
      place();
    };
    gsap.ticker.add(tick);
    // He leans one way and the ring the other.
    mm.add(`(hover: hover) and ${MOTION_OK}`, () => {
      const man = gsap.quickTo("[data-man]", "x", { duration: 1.2, ease: "power3.out" }), orbit = gsap.quickTo("[data-ring]", "x", { duration: 1.2, ease: "power3.out" }), back = gsap.quickTo("[data-back]", "x", { duration: 1.6, ease: "power3.out" });
      const move = (e: PointerEvent) => { const n = e.clientX / innerWidth - 0.5; man(n * 26); orbit(n * -18); back(n * -30); };
      addEventListener("pointermove", move);
      return () => removeEventListener("pointermove", move);
    });
    return () => { gsap.ticker.remove(tick); watch.disconnect(); };
  }, { scope: root });

  // Paused, or asked for less motion: the ring only moves when dragged.
  useEffect(() => { ring.current.speed = playing && matchMedia(MOTION_OK).matches ? 1 : 0; }, [playing]);

  const grab = (e: React.PointerEvent) => { Object.assign(ring.current, { held: true, moved: 0, push: 0, x: e.clientX }); };
  const drag = (e: React.PointerEvent) => {
    const r = ring.current;
    if (!r.held) return;
    const d = e.clientX - r.x;
    r.x = e.clientX; r.moved += Math.abs(d); r.push = d * 0.005; r.spin += r.push;
    if (r.moved > 6 && !e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
  };
  const drop = () => { ring.current.held = false; };
  // Tabbing to a card brings it round to the front.
  const front = (i: number) => {
    const r = ring.current, goal = -i * step;
    gsap.to(r, { spin: goal + Math.round((r.spin - goal) / TURN) * TURN, duration: matchMedia(MOTION_OK).matches ? 0.7 : 0, ease: "power3.out" });
  };

  return (
    <header ref={root} className="sticky top-0 flex h-svh min-h-[36rem] flex-col overflow-hidden bg-[#120a08] text-ivory">
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <div data-back className="absolute -inset-x-5 inset-y-0"><Image src="/me/backdrop.webp" alt="" fill preload sizes="(orientation: portrait) 150svh, 105vw" quality={75} className="object-cover opacity-35" /></div>
        <div className="hero-shade absolute inset-0" />
      </div>
      <Nav clear colour="ivory" />

      <div className="relative min-h-0 flex-1 max-lg:portrait:flex max-lg:portrait:flex-col">
        <div ref={stage} data-stage onPointerDown={grab} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} onPointerLeave={drop}
          onClickCapture={(e) => { if (ring.current.moved > 6) { e.preventDefault(); e.stopPropagation(); } }}
          className="hero-stage absolute inset-0 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing max-lg:portrait:relative max-lg:portrait:inset-auto max-lg:portrait:min-h-0 max-lg:portrait:flex-1">
          <div data-ring className="absolute inset-0">
            {work.map((c, i) => (
              <Link key={c.href} href={c.href} data-card draggable={false} aria-label={c.title} onFocus={(e) => { if (e.target.matches(":focus-visible")) front(i); }}
                className="hero-card invisible absolute left-0 top-0 block aspect-[4/5] overflow-hidden shadow-[0_14px_40px_rgb(0_0_0/.35)]">
                <Image src={c.src} alt="" fill preload={i < 4} draggable={false} sizes="(min-width:1024px) 16vw, 30vw" className="object-cover" />
              </Link>
            ))}
            <div data-man className="pointer-events-none absolute inset-0 z-10">
              {/* A cut-out at its final size; its height sets its width. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img data-me src={me.src} width={me.width} height={me.height} alt={me.alt} fetchPriority="high" className="hero-man absolute bottom-0 w-auto max-w-none" style={{ height: `${me.tall * 100}%`, translate: `${-me.middle * 100}% 0` }} />
            </div>
          </div>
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
        <div data-intro className="gutter flex flex-col gap-3 py-4 lg:flex-row lg:gap-4 lg:py-5 lg:items-center lg:justify-between">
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
