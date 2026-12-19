"use client";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import type { Shot } from "@/lib/site";
import PhotoGrid, { shapeFor } from "./PhotoGrid";

/** Shows the first photos, then the rest of the set when asked. Both blocks share one shape and each ends level. */
export default function Gallery({ shots, alts, first, total }: { shots: Shot[]; alts: string[]; first: number; total: number }) {
  const [open, setOpen] = useState(false);
  const mounted = useRef(false);
  const shape = shapeFor(shots);
  const more = shots.length > first;

  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    const id = setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => clearTimeout(id);
  }, [open]);

  return (
    <>
      <PhotoGrid shots={shots.slice(0, first)} alts={alts.slice(0, first)} shape={shape} />
      {open && more && <div className="mt-3 lg:mt-6"><PhotoGrid shots={shots.slice(first)} alts={alts.slice(first)} shape={shape} /></div>}
      {more && (
        <div className="mt-12 flex justify-center lg:mt-16">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="cursor-pointer border border-current px-8 py-4 transition-opacity hover:opacity-70">
            {open ? "Show fewer photos" : `View the full gallery, ${total} photos`}
          </button>
        </div>
      )}
    </>
  );
}
