"use client";
import Image from "next/image";
import { useState } from "react";
import { palette, type Colour } from "@/lib/palette";
import { posters, projects, site } from "@/lib/site";
import ContactLinks from "./ContactLinks";
import Nav from "./Nav";

const cover = (slug: string, n = 0) => projects.find((p) => p.slug === slug)!.shots[n].src;
const jobs: { label: string; colour: Colour; src: string; subject: string }[] = [
  { label: "Food", colour: "forest", src: cover("dravida", 1), subject: "Food retouching" },
  { label: "Jewellery", colour: "navy", src: cover("soma", 15), subject: "Jewellery retouching" },
  { label: "Fashion", colour: "burgundy", src: cover("kosaraju", 4), subject: "Fashion retouching" },
  { label: "Posters and posts", colour: "camel", src: posters[2].src, subject: "Poster and social design" },
];
const brief = [
  ["The files", "Raw photos, or a link to the folder."],
  ["Where it will run", "Menu, feed, website, packaging or print."],
  ["A reference", "One image with the mood or colour you want."],
  ["The date", "When you need it finished."],
];

/** Choosing a job recolours the page and fills in the email subject. */
export default function ContactStage() {
  const [n, setN] = useState(0);
  const job = jobs[n], tone = palette[job.colour];
  return (
    <div className="transition-colors duration-700" style={{ backgroundColor: tone.hex, color: tone.on }}>
      <Nav current="/contact" colour={job.colour} />
      <main id="main" className="gutter grid gap-12 pb-24 pt-32 lg:min-h-svh lg:grid-cols-[7fr_5fr] lg:gap-16 lg:pb-28 lg:pt-36">
        <div className="flex flex-col gap-12">
          <h1 className="display text-[clamp(3.5rem,9vw,10rem)]">Tell me about the photos</h1>
          <div data-intro>
            <p className="mb-4 text-xl">What do you need finished?</p>
            <div role="group" aria-label="Type of work" className="flex flex-wrap gap-2.5">
              {jobs.map((j, i) => (
                <button key={j.label} type="button" aria-pressed={i === n} onClick={() => setN(i)} className="cursor-pointer border border-current px-5 py-3 transition-colors"
                  style={i === n ? { backgroundColor: tone.on, color: tone.hex } : undefined}>{j.label}</button>
              ))}
            </div>
          </div>
          <div data-intro><ContactLinks subject={job.subject} className="space-y-3 text-[clamp(1.5rem,3.1vw,3rem)] leading-tight" />
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a href={site.resume} target="_blank" rel="noopener" className="border border-transparent px-7 py-4 transition-opacity hover:opacity-85" style={{ backgroundColor: tone.on, color: tone.hex }}>Open my resume</a>
              <a href={site.letter} target="_blank" rel="noopener" className="border border-current px-7 py-4 transition-opacity hover:opacity-85">Experience letter from Pakanati Studios</a>
            </div>
          </div>
          <dl className="mt-auto grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {brief.map(([t, d]) => <div key={t} data-intro><dt className="display text-[1.75rem]">{t}</dt><dd className="mt-1 max-w-[32ch]">{d}</dd></div>)}
          </dl>
        </div>
        <div data-parallax className="relative min-h-[70svh] overflow-hidden lg:min-h-0">
          {jobs.map((j, i) => <Image key={j.label} src={j.src} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover transition-[clip-path] duration-1000 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ clipPath: i <= n ? "inset(0)" : "inset(100% 0 0 0)" }} />)}
        </div>
      </main>
    </div>
  );
}
