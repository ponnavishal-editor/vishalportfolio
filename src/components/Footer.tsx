"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { colours, palette } from "@/lib/palette";
import { projects, site } from "@/lib/site";
import ContactLinks from "./ContactLinks";

const heights = [62, 88, 44, 100, 70, 52, 94, 58, 80, 40];

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  // Ten swatches stand up behind the headline as the page ends.
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from("[data-bar]", { scaleY: 0, transformOrigin: "50% 100%", ease: "none", stagger: 0.04, scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 35%", scrub: 0.6 } });
    });
  }, { scope: root });

  return (
    <footer ref={root} className="relative z-10 bg-espresso text-ivory">
      <div aria-hidden className="flex h-28 items-end overflow-hidden lg:h-52">
        {colours.map((c, i) => <span key={c} data-bar className="flex-1" style={{ backgroundColor: palette[c].hex, height: `${heights[i]}%` }} />)}
      </div>
      <div className="gutter grid gap-14 pb-10 pt-14 lg:grid-cols-[7fr_5fr] lg:pb-12 lg:pt-20">
        <Link href="/contact" className="display max-w-[10ch] text-[clamp(3rem,8.4vw,8.75rem)]">Send me your raw files</Link>
        <div data-rise className="flex flex-col justify-between gap-12">
          <ContactLinks className="space-y-2 text-[clamp(1.35rem,2.2vw,2rem)]" />
          <div className="grid grid-cols-2 gap-8">
            <ul className="space-y-1.5">
              {[["/work", "Work"], ["/retouching", "Retouching"], ["/design", "Design"], ["/contact", "Contact"]].map(([h, l]) => <li key={h}><Link href={h} className="navlink">{l}</Link></li>)}
              <li><a href={site.resume} target="_blank" rel="noopener" className="navlink">Resume</a></li>
              <li><a href={site.letter} target="_blank" rel="noopener" className="navlink">Experience letter</a></li>
            </ul>
            <ul className="space-y-1.5">
              {projects.slice(0, 4).map((p) => <li key={p.slug}><Link href={`/work/${p.slug}`} className="navlink">{p.title}</Link></li>)}
            </ul>
          </div>
          <p className="text-ivory/75">{site.name}, {site.role.toLowerCase()}</p>
        </div>
      </div>
    </footer>
  );
}
