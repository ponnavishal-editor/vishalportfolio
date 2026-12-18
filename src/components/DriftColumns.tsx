"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Shot } from "@/lib/site";

/** Photo columns that travel at different speeds. They line up again on small screens.
 *  With `level` the columns also settle into one straight bottom edge:
 *  "last" crops only the final photo to get there, "all" shares the crop so thinly that no photo shows it. */
export default function DriftColumns({ shots, alts, columns = 3, level }: { shots: Shot[]; alts: string[]; columns?: 3 | 4; level?: "last" | "all" }) {
  const root = useRef<HTMLDivElement>(null);
  // Fill the shortest column first so the ends stay close together.
  const cols = Array.from({ length: columns }, () => ({ h: 0, items: [] as number[] }));
  if (columns === 3) cols[1].h = -0.02; // a leftover photo lands in the middle
  shots.forEach((s, i) => { const c = cols.reduce((a, b) => (b.h < a.h - 0.005 ? b : a)); c.items.push(i); c.h += s.height / s.width; });
  const travel = [50, -60, 80, -40];

  useGSAP(() => {
    gsap.matchMedia().add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-col]").forEach((el, i) =>
        gsap.fromTo(el, { y: travel[i] }, { y: level ? 0 : -travel[i], ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: level ? "bottom bottom" : "bottom top", scrub: 0.5 } }));
    });
  }, { scope: root });

  return (
    <div ref={root} className={`grid grid-cols-2 gap-3 lg:gap-6 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {cols.map((c, i) => (
        <div key={i} data-col className={`flex flex-col gap-3 lg:gap-6 ${i === 2 && columns === 3 ? "max-lg:col-span-2" : ""}`}>
          {c.items.map((n, k) => (
            <Image key={shots[n].src} data-reveal src={shots[n].src} width={shots[n].width} height={shots[n].height} alt={alts[n]} sizes={columns === 4 ? "(min-width:1024px) 25vw, 50vw" : "(min-width:1024px) 33vw, 100vw"} style={level === "all" ? { flexGrow: shots[n].height / shots[n].width } : undefined} className={`h-auto w-full ${level === "all" ? "object-cover" : level && k === c.items.length - 1 ? "grow object-cover" : ""}`} />
          ))}
        </div>
      ))}
    </div>
  );
}
