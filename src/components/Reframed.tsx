import Image from "next/image";
import type { reframed } from "@/lib/site";

/** The finished piece, with the raw photo it came from underneath. */
export default function Reframed({ items, columns }: { items: typeof reframed; columns: 2 | 3 }) {
  const sizes = columns === 3 ? "(min-width:1024px) 31vw, (min-width:640px) 48vw, 100vw" : "(min-width:640px) 48vw, 100vw";
  return (
    <div className={`grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:gap-x-10 lg:gap-y-20 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((r) => (
        <figure key={r.id}>
          <div data-reveal className="relative aspect-[2/3] overflow-hidden"><Image src={r.edit.src} fill alt={`${r.title}, finished`} sizes={sizes} className="object-cover" /></div>
          <figcaption className="mt-3 grid grid-cols-[2fr_3fr] gap-4">
            <span><span className="relative block aspect-[4/5] overflow-hidden"><Image src={r.raw.src} fill alt={`${r.title}, raw photo`} sizes="(min-width:640px) 18vw, 40vw" className="object-cover" /></span><span className="mt-1 block">Raw photo</span></span>
            <span><span className="display h-item block">{r.title}</span><span className="mt-2 block leading-snug">{r.note}</span></span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
