"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { posters, valentine } from "@/lib/site";
import SectionHead from "./SectionHead";

const cards = [posters[3], posters[2], posters[0], valentine[0], posters[7]];

/** Posters fan open like a swatch deck. */
export default function PosterFan() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from("[data-card]", { rotation: 0, x: 0, y: 40, ease: "none", scrollTrigger: { trigger: root.current, start: "top 65%", end: "center 50%", scrub: 0.6 } });
    });
  }, { scope: root });

  return (
    <section ref={root} aria-labelledby="fan" className="band overflow-hidden bg-camel text-espresso">
      <SectionHead id="fan" title="Posters, posts and loops" className="gutter">
        <div className="whitespace-nowrap"><Link href="/design" className="inline-block bg-espresso text-lg px-7 py-4 text-ivory transition-colors hover:bg-burgundy">See the design work</Link></div>
      </SectionHead>
      <div className="relative mx-auto [--spread:40%] lg:[--spread:64%] h-[78vw] max-h-[40rem] lg:h-[40vw]">
        {cards.map((s, i) => {
          const n = i - 2;
          return (
            <div key={s.src} data-card className="absolute left-1/2 top-0 -ml-[19vw] aspect-[4/5] w-[38vw] origin-[50%_130%] overflow-hidden shadow-[0_12px_40px_rgb(44_19_16/.35)] lg:-ml-[11vw] lg:w-[22vw]"
              style={{ transform: `translateX(calc(${n} * var(--spread))) rotate(${n * 6}deg)` }}>
              <Image src={s.src} alt="" fill sizes="(min-width:1024px) 22vw, 38vw" className="object-cover" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
