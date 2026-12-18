"use client";
import Image from "next/image";
import { useState } from "react";
import Slider from "@/components/Slider";
import { pairGroups, pairs, pairTones } from "@/lib/site";

export default function Compare() {
  const [id, setId] = useState(pairs[0].id);
  const p = pairs.find((q) => q.id === id)!, tones = pairTones[id];

  return (
    <div className="bg-charcoal pb-24 pt-28 text-ivory lg:pb-36 lg:pt-32">
      <div className="gutter mb-10 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
        <h1 className="display sm:whitespace-nowrap text-[clamp(3.5rem,8.6vw,10rem)]">Raw to finished</h1>
        <p data-intro className="max-w-[32ch] text-xl lg:pb-3">Drag across the photo. Left is what the camera recorded, right is what I delivered.</p>
      </div>

      <div data-intro role="group" aria-label="Choose a kind of retouching" className="gutter mb-8 flex flex-wrap gap-x-8 gap-y-3 text-xl">
        {pairGroups.map((g) => (
          <button key={g} type="button" aria-pressed={g === p.group} onClick={() => setId(pairs.find((q) => q.group === g)!.id)} className="navlink cursor-pointer py-1 opacity-75 hover:opacity-100 aria-pressed:opacity-100">{g}</button>
        ))}
      </div>

      <div className="gutter grid gap-8 lg:grid-cols-[8fr_4fr] lg:gap-12">
        <div>
          <Slider pair={p} className="h-[70svh] lg:h-[82svh]" sizes="(min-width:1024px) 66vw, 100vw" />
          {/* Colours measured from the two files, so the grade is visible as swatches. */}
          <div className="mt-4 grid grid-cols-2 gap-px">
            {(["raw", "edit"] as const).map((k) => (
              <div key={k}>
                <div aria-hidden className="flex h-16 lg:h-24">{tones[k].map((c, i) => <span key={i} className="flex-1 transition-colors duration-1000" style={{ backgroundColor: c, transitionDelay: `${i * 70}ms` }} />)}</div>
                <p className="mt-2">{k === "raw" ? "Colours in the raw" : "Colours in the edit"}</p>
              </div>
            ))}
          </div>
        </div>

        <div data-intro role="group" aria-label="Choose a photo" className="flex flex-col">
          {pairs.filter((q) => q.group === p.group).map((q) => (
            <button key={q.id} type="button" aria-pressed={q.id === id} onClick={() => setId(q.id)}
              className="grid w-full cursor-pointer grid-cols-[4rem_1fr] gap-4 border-t border-ivory/25 py-3 text-left transition-opacity last:border-b hover:opacity-100 aria-[pressed=false]:opacity-70">
              <span className="relative block h-16 overflow-hidden"><Image src={`/work/pairs/${q.id}-edit.webp`} alt="" fill sizes="64px" className="object-cover" style={{ objectPosition: q.position }} /></span>
              <span className="self-center">
                <span className="display block text-[1.6rem]">{q.title}</span>
                {q.id === id && <span className="mt-2 block max-w-[38ch] leading-snug">{q.note}</span>}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
