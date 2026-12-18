"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { palette, type Colour } from "@/lib/palette";

const stripes: Colour[] = ["navy", "burgundy", "camel", "forest", "oxblood"];

/** Swatch stripes close over the old page and open on the new one. */
export default function PageStripes() {
  const root = useRef<HTMLDivElement>(null);
  const covered = useRef(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const bars = root.current!.children;
    let rescue: ReturnType<typeof setTimeout>;
    const open = () => {
      covered.current = false;
      gsap.to(bars, { scaleY: 0, transformOrigin: "50% 0%", duration: 0.6, stagger: 0.05, ease: "power3.inOut", overwrite: true });
    };
    if (covered.current) open();

    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a");
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin) return;
      if (a.pathname === location.pathname || !matchMedia(MOTION_OK).matches) return;
      e.preventDefault();
      e.stopPropagation();
      if (covered.current) return;
      covered.current = true;
      router.prefetch(a.pathname);
      gsap.fromTo(bars, { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.45, stagger: 0.04, ease: "power3.inOut", overwrite: true, onComplete: () => { router.push(a.pathname); rescue = setTimeout(open, 4000); } });
    };
    document.addEventListener("click", click, true);
    return () => { document.removeEventListener("click", click, true); clearTimeout(rescue); };
  }, [pathname, router]);

  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 z-[80] flex">
      {stripes.map((c) => <span key={c} className="-mr-px h-full flex-1" style={{ backgroundColor: palette[c].hex, transform: "scaleY(0)" }} />)}
    </div>
  );
}
