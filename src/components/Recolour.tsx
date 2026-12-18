"use client";
import Image from "next/image";
import { useState } from "react";
import { recolour } from "@/lib/site";

/** One shoot, four product colours. Choosing a swatch recolours the skirt and the whole section. */
export default function Recolour() {
  const [active, setActive] = useState(0);
  const { frames, colours } = recolour, c = colours[active];

  return (
    <section className="gutter py-28 transition-colors duration-700 lg:py-40" style={{ backgroundColor: `#${c.hex}`, color: c.on }}>
      <div className="mb-12 grid gap-8 lg:mb-16 lg:grid-cols-[7fr_5fr] lg:items-end">
        <h2 className="display text-[clamp(3rem,8vw,9rem)]">One shoot, every colour</h2>
        <p data-rise className="max-w-[40ch] text-xl">The same three photos, matched to four exact colour codes. Pick one and the whole set changes.</p>
      </div>
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4" role="group" aria-label="Choose a product colour">
        {colours.map((k, i) => (
          <button key={k.hex} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="cursor-pointer border border-current p-1.5 text-left outline-current aria-pressed:outline aria-pressed:outline-2">
            <span aria-hidden className="block h-14 lg:h-20" style={{ backgroundColor: `#${k.hex}`, boxShadow: "inset 0 0 0 1px rgb(255 255 255 / .35)" }} />
            <span className="flex flex-wrap justify-between gap-x-3 px-1 pt-2"><span>{k.name}</span><span>#{k.hex}</span></span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {frames.map((f, n) => (
          <div key={f} className={`relative aspect-[2/3] overflow-hidden ${n === 0 ? "max-lg:col-span-2" : ""}`}>
            {colours.map((k, i) => (
              <Image key={k.hex} src={`/work/recolour/${k.hex}-${f}.webp`} alt={i === active ? `Long skirt in ${k.name.toLowerCase()}, view ${n + 1}` : ""} aria-hidden={i !== active} fill sizes="(min-width:1024px) 32vw, 100vw" className="object-cover transition-opacity duration-700" style={{ opacity: i === active ? 1 : 0, transitionDelay: `${n * 90}ms` }} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
