"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { palette, type Colour } from "@/lib/palette";
import { projects, site } from "@/lib/site";

const pages: Record<string, [string, Colour]> = { "/": [site.name, "oxblood"], "/work": ["Work", "navy"], "/retouching": ["Retouching", "charcoal"], "/design": ["Design", "camel"], "/contact": ["Contact", "forest"], "/resume": ["Resume", "slate"] };
const pageFor = (path: string): [string, Colour] => {
  const p = projects.find((q) => path === `/work/${q.slug}`);
  return p ? [p.title, p.colour] : pages[path] ?? [site.name, "oxblood"];
};

/** A sheet of the next page's colour rises with a curved edge, shows its name, then lifts away. */
export default function PageCurtain() {
  const root = useRef<HTMLDivElement>(null);
  const covered = useRef(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const path = root.current!.querySelector("path")!, name = root.current!.querySelector("span")!;
    let rescue: ReturnType<typeof setTimeout>;
    // `edge` is the height of the sheet's sides, `bend` how far its middle runs ahead or behind.
    const sheet = { edge: 100, bend: 0 };
    const draw = (end: number) => path.setAttribute("d", `M0 ${end}V${sheet.edge}Q50 ${sheet.edge + sheet.bend * 2} 100 ${sheet.edge}V${end}Z`);

    const open = () => {
      covered.current = false;
      Object.assign(sheet, { edge: 100, bend: 0 });
      gsap.timeline({ delay: 0.12, onUpdate: () => draw(0), onComplete: () => path.setAttribute("d", "") })
        .to(name, { yPercent: -115, duration: 0.45, ease: "power3.in" }, 0)
        .set(name, { autoAlpha: 0 })
        .to(sheet, { edge: 0, duration: 0.95, ease: "power4.inOut" }, 0.15)
        .to(sheet, { bend: 16, duration: 0.45, ease: "power2.in" }, 0.15)
        .to(sheet, { bend: 0, duration: 0.5, ease: "power2.out" }, 0.6);
    };
    if (covered.current) open();

    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a");
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute("download") || a.origin !== location.origin) return;
      if (a.pathname === location.pathname || !matchMedia(MOTION_OK).matches) return;
      e.preventDefault();
      e.stopPropagation();
      if (covered.current) return;
      covered.current = true;
      const from = location.pathname;
      router.prefetch(a.pathname);
      const [title, colour] = pageFor(a.pathname);
      path.setAttribute("fill", palette[colour].hex);
      name.textContent = title;
      name.style.color = palette[colour].on;
      Object.assign(sheet, { edge: 100, bend: 0 });
      gsap.timeline({ onUpdate: () => draw(100), onComplete: () => { if (location.pathname !== from) return open(); router.push(a.pathname + a.hash); rescue = setTimeout(open, 4000); } })
        .to(sheet, { edge: 0, duration: 0.8, ease: "power4.inOut" }, 0)
        .to(sheet, { bend: -16, duration: 0.4, ease: "power2.in" }, 0)
        .to(sheet, { bend: 0, duration: 0.4, ease: "power2.out" }, 0.4)
        .fromTo(name, { yPercent: 115, autoAlpha: 1 }, { yPercent: 0, duration: 0.6, ease: "expo.out" }, 0.4);
    };
    document.addEventListener("click", click, true);
    return () => { document.removeEventListener("click", click, true); clearTimeout(rescue); };
  }, [pathname, router]);

  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 z-[80]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path /></svg>
      <div className="gutter absolute inset-0 grid place-items-center overflow-hidden">
        <div className="overflow-hidden"><span className="display block px-[.15em] pb-[.5em] pt-[.25em] text-center h-page" style={{ visibility: "hidden" }} /></div>
      </div>
    </div>
  );
}
