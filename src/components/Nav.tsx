"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { palette, swatch, type Colour } from "@/lib/palette";
import { site } from "@/lib/site";

const pages: [string, string, Colour][] = [["/work", "Work", "navy"], ["/retouching", "Retouching", "burgundy"], ["/design", "Design", "camel"], ["/contact", "Contact", "forest"]];

/** Slides away as you read down and returns when you scroll up. `clear` lets the hero show through at the top. */
export default function Nav({ current, colour = "ivory", clear = false }: { current?: string; colour?: Colour; clear?: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [top, setTop] = useState(true);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setTop(y < 40);
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 160); last = y; }
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const wide = matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    document.documentElement.style.overflow = "hidden";
    addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", key); wide.removeEventListener("change", close); };
  }, [open]);

  useGSAP(() => {
    if (open && matchMedia(MOTION_OK).matches) gsap.from(menu.current!.querySelectorAll("li"), { xPercent: 100, duration: 0.7, stagger: 0.07, ease: "expo.out" });
  }, { dependencies: [open], scope: menu });

  const see = clear && top && !open;
  const tone = palette[open ? "ivory" : colour];

  return (
    <nav aria-label="Main" className="fixed inset-x-0 top-0 z-50">
      <div className={`${see ? "" : "weave "}gutter relative z-10 flex items-center justify-between py-4 transition-[translate,background-color,color] duration-500`}
        style={{ translate: hidden && !open ? "0 -101%" : "0 0", backgroundColor: see ? "transparent" : tone.hex, color: see ? palette.ivory.hex : tone.on }}>
        <Link href="/" className="display text-[1.9rem] leading-none">{site.name}</Link>
        <ul className="flex items-baseline gap-9 max-md:hidden">
          {pages.map(([href, label]) => <li key={href}><Link href={href} aria-current={current === href ? "page" : undefined} className="navlink">{label}</Link></li>)}
          <li><Link href="/resume" aria-current={current === "/resume" ? "page" : undefined} className="navlink">Resume</Link></li>
        </ul>
        <button ref={button} type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="-mr-2 cursor-pointer px-2 py-2 md:hidden">{open ? "Close" : "Menu"}</button>
      </div>
      <div ref={menu} id="menu" hidden={!open} className="fixed inset-0 overflow-hidden bg-ivory pt-16 md:hidden">
        <ul className="flex h-full flex-col">
          {pages.map(([href, label, c]) => (
            <li key={href} className="flex-1">
              <Link href={href} onClick={() => setOpen(false)} aria-current={current === href ? "page" : undefined} style={swatch(c)} className="display gutter flex h-full items-end pb-9 text-[3.25rem]">{label}</Link>
            </li>
          ))}
          <li className="flex-1"><Link href="/resume" onClick={() => setOpen(false)} aria-current={current === "/resume" ? "page" : undefined} style={swatch("slate")} className="display gutter flex h-full items-end pb-9 text-[3.25rem]">Resume</Link></li>
        </ul>
      </div>
    </nav>
  );
}
