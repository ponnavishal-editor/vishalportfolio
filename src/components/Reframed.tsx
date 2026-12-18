import Image from "next/image";
import type { reframed } from "@/lib/site";

/** The finished piece, with the raw photo it came from underneath. */
export default function Reframed({ items, columns }: { items: typeof reframed; columns: 2 | 3 }) {
  const sizes = columns === 3 ? "(min-width:1024px) 31vw, (min-width:640px) 48vw, 100vw" : "(min-width:640px) 48vw, 100vw";
  return (
    <div className={`gap-6 sm:columns-2 lg:gap-10 ${columns === 3 ? "lg:columns-3" : ""}`}>
      {items.map((r) => (
        <figure key={r.id} className="mb-16 break-inside-avoid lg:mb-24">
          <div data-reveal><Image src={r.edit.src} width={r.edit.width} height={r.edit.height} alt={`${r.title}, finished`} sizes={sizes} className="h-auto w-full" /></div>
          <figcaption className="mt-3 grid grid-cols-[2fr_3fr] gap-4">
            <span><Image src={r.raw.src} width={r.raw.width} height={r.raw.height} alt={`${r.title}, raw photo`} sizes="(min-width:640px) 18vw, 40vw" className="h-auto w-full" /><span className="mt-1 block">Raw photo</span></span>
            <span><span className="display block text-[1.85rem]">{r.title}</span><span className="mt-2 block leading-snug">{r.note}</span></span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
