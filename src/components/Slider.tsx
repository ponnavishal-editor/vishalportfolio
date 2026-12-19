"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import type { Pair } from "@/lib/site";

/** Raw on the left, edit on the right. Opens raw, then the edit wipes across to the middle. */
export default function Slider({ pair: p, className, sizes }: { pair: Pair; className: string; sizes: string }) {
  const [x, setX] = useState(50);
  const root = useRef<HTMLDivElement>(null);
  const sweep = useRef<gsap.core.Tween | null>(null);

  useGSAP(() => {
    if (!matchMedia(MOTION_OK).matches) return;
    const v = { x: 100 };
    sweep.current = gsap.to(v, { x: 50, duration: 1.5, delay: 0.25, ease: "power3.inOut", onStart: () => setX(100), onUpdate: () => setX(v.x), scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
  }, { dependencies: [p.id], revertOnUpdate: true });

  const photo = (kind: "raw" | "edit", alt: string) => (
    <Image key={p.id + kind} src={`/work/pairs/${p.id}-${kind}.webp`} alt={`${p.title}, ${alt}`} fill sizes={sizes} className="object-cover" style={{ objectPosition: p.position }} draggable={false} />
  );

  return (
    <div ref={root} className={`compare ${className}`}>
      {photo("edit", "finished edit")}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>{photo("raw", "raw photo")}</div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-ivory" style={{ left: `${x}%` }}>
        <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory text-espresso">
          <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 1 1 6l5 5M16 1l5 5-5 5" /></svg>
        </span>
      </div>
      {/* Each label leaves once its side is nearly closed. */}
      <span aria-hidden className="compare-tag left-3" style={{ opacity: x > 22 ? 1 : 0 }}>Before</span>
      <span aria-hidden className="compare-tag right-3" style={{ opacity: x < 78 ? 1 : 0 }}>After</span>
      <input type="range" min={0} max={100} step={0.5} value={x} onPointerDown={() => sweep.current?.kill()} onChange={(e) => { sweep.current?.kill(); setX(+e.target.value); }} aria-label={`${p.title}: slide between the raw photo and the finished edit`} />
    </div>
  );
}
