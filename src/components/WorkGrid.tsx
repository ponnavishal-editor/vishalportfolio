"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP, Flip, ScrollTrigger, MOTION_OK } from "@/lib/gsap";
import { projects, type Category } from "@/lib/site";
import ProjectCard from "./ProjectCard";

const filters: ("All" | Category)[] = ["All", "Food", "Jewellery", "Fashion"];

export default function WorkGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const grid = useRef<HTMLUListElement>(null);
  const before = useRef<Flip.FlipState | null>(null);
  const triggers = useRef<ScrollTrigger[]>([]);
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  // Cards rise in as you scroll.
  useGSAP(() => {
    if (!matchMedia(MOTION_OK).matches) return;
    const cards = gsap.utils.toArray<HTMLElement>(grid.current!.children);
    gsap.set(cards, { opacity: 0, y: 60 });
    triggers.current = ScrollTrigger.batch(cards, { start: "top 95%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }) });
  }, { scope: grid });

  // Filtering slides the remaining cards to their new places.
  useGSAP(() => {
    if (!before.current) return;
    Flip.from(before.current, {
      targets: grid.current!.children, duration: 0.7, ease: "power3.inOut", stagger: 0.02,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.5, delay: 0.25 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
    before.current = null;
  }, { dependencies: [filter], scope: grid });

  const choose = (f: (typeof filters)[number]) => {
    if (f === filter) return;
    if (matchMedia(MOTION_OK).matches) {
      const cards = grid.current!.children;
      triggers.current.forEach((t) => t.kill());
      triggers.current = [];
      gsap.killTweensOf(cards);
      gsap.set(cards, { opacity: 1, x: 0, y: 0, scale: 1 });
      before.current = Flip.getState(cards);
    }
    setFilter(f);
  };

  return (
    <>
      <div role="group" aria-label="Filter by type" data-intro className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => choose(f)} className="cursor-pointer border border-espresso px-5 py-2.5 transition-colors hover:bg-espresso hover:text-ivory aria-pressed:bg-espresso aria-pressed:text-ivory">{f}</button>
        ))}
      </div>
      <ul ref={grid} className="grid grid-cols-2 gap-x-3 gap-y-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
        {shown.map((p) => <li key={p.slug} data-flip-id={p.slug}><ProjectCard project={p} sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw" /></li>)}
      </ul>
    </>
  );
}
