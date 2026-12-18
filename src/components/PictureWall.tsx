"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { wall } from "@/lib/site";

const rows = [wall.slice(0, 9), wall.slice(9, 18), wall.slice(18)];

/** Three rows of finished work that slide past each other as you scroll. */
export default function PictureWall() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, i) => {
        const spare = () => -Math.max(0, row.scrollWidth - innerWidth);
        const [from, to] = i % 2 ? [spare, () => 0] : [() => 0, spare];
        gsap.fromTo(row, { x: from }, { x: to, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true } });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} aria-labelledby="wall" className="overflow-hidden bg-navy pb-3 pt-20 text-ivory lg:pt-24">
      <div className="gutter mb-10 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="wall" className="display text-[clamp(3rem,7.4vw,8rem)]">Plates, people and places</h2>
        <p className="shrink-0 text-xl lg:pb-3"><Link href="/work" className="underlink">See all the work</Link></p>
      </div>
      <div className="flex flex-col gap-3">
        {rows.map((row, r) => (
          <div key={r} data-row aria-hidden className="flex w-max gap-3">
            {row.map((s) => (
              <div key={s.src} className="relative h-[30svh] shrink-0 overflow-hidden lg:h-[46svh]" style={{ aspectRatio: s.width / s.height }}>
                <Image src={s.src} alt="" fill sizes="(min-width:1024px) 40vw, 60vw" className="object-cover transition-[scale] duration-700 hover:scale-105" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
