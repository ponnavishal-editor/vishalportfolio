"use client";
import { useEffect, useRef } from "react";
import { videos } from "@/lib/site";

export default function Loops() {
  const root = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
      const v = target as HTMLVideoElement;
      if (still) v.controls = true;
      else if (isIntersecting) v.play().catch(() => { v.controls = true; });
      else v.pause();
    }), { threshold: 0.2 });
    root.current!.querySelectorAll("video").forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  return (
    <ul ref={root} className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-5 md:gap-x-5">
      {videos.map((v) => (
        <li data-rise key={v.id} className="max-md:first:col-span-2">
          <video src={`/work/motion/${v.id}.mp4`} muted loop playsInline preload="metadata" aria-label={v.label} className="aspect-[4/5] w-full bg-black/10 object-cover" />
          <p className="mt-3">{v.label}</p>
        </li>
      ))}
    </ul>
  );
}
