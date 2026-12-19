"use client";
import Image from "next/image";
import { useState } from "react";
import Slider from "@/components/Slider";
import { pairGroups, pairs, pairTones } from "@/lib/site";

export default function Compare() {
  const [id, setId] = useState(pairs[0].id);
  const p = pairs.find((q) => q.id === id)!, tones = pairTones[id], group = pairGroups.find((g) => g.name === p.group)!;

  return (
    <div className="page-top bg-charcoal pb-20 text-ivory lg:pb-32">
      <div className="section-head gutter">
        <h1 className="display h-page sm:whitespace-nowrap">Raw to finished</h1>
        <p data-intro >Drag across the photo. Left is what the camera recorded, right is what I delivered.</p>
      </div>

      <div data-intro role="group" aria-label="Choose a kind of retouching" className="gutter flex flex-wrap gap-2.5">
        {pairGroups.map((g) => (
          <button key={g.name} type="button" aria-pressed={g === group} onClick={() => setId(pairs.find((q) => q.group === g.name)!.id)} className="cursor-pointer border border-ivory px-5 py-3 transition-colors hover:bg-ivory hover:text-charcoal aria-pressed:bg-ivory aria-pressed:text-charcoal">{g.name}</button>
        ))}
      </div>
      <p data-intro aria-live="polite" className="gutter mb-8 mt-5 text-xl">{group.note}</p>

      <div className="gutter grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <div>
          <Slider pair={p} className="h-[70svh] lg:h-[82svh]" sizes="(min-width:1024px) 58vw, 100vw" />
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
                <span className="display h-item block">{q.title}</span>
                {q.id === id && <span className="mt-2 block max-w-[38ch] leading-snug">{q.note}</span>}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
