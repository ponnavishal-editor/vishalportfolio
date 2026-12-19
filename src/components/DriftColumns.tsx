"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Shot } from "@/lib/site";

const travel = [50, -60, 80, -40];

/** Four columns of designs at their own proportions, since posters carry text to the edges.
 *  The columns travel at different speeds, then settle into one straight bottom edge. Only the last design in each is cropped. */
export default function DriftColumns({ shots, alts }: { shots: Shot[]; alts: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  // Fill the shortest column first so the ends stay close together.
  const cols = travel.map(() => ({ h: 0, items: [] as number[] }));
  shots.forEach((s, i) => { const c = cols.reduce((a, b) => (b.h < a.h - 0.005 ? b : a)); c.items.push(i); c.h += s.height / s.width; });

  useGSAP(() => {
    gsap.matchMedia().add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-col]").forEach((el, i) =>
        gsap.fromTo(el, { y: travel[i] }, { y: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: 0.5 } }));
    });
  }, { scope: root });

  return (
    <div ref={root} className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-6">
      {cols.map((c, i) => (
        <div key={i} data-col className="flex flex-col gap-3 lg:gap-6">
          {c.items.map((n, k) => (
            <Image key={shots[n].src} data-reveal src={shots[n].src} width={shots[n].width} height={shots[n].height} alt={alts[n]} sizes="(min-width:1024px) 25vw, 50vw" className={`h-auto w-full ${k === c.items.length - 1 ? "grow object-cover" : ""}`} />
          ))}
        </div>
      ))}
    </div>
  );
}
