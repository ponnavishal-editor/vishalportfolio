"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, SplitText, MOTION_OK } from "@/lib/gsap";

/** Words ink in as you read, then the photo opens to full screen and the edit wipes over the raw. */
export default function Develop() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP((_, contextSafe) => {
    let alive = true;
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "[data-stage]", start: "top top", end: "bottom bottom", scrub: 0.4 } })
        .fromTo("[data-frame]", { clipPath: "inset(22% 30% 22% 30%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 })
        .fromTo("[data-frame] img", { scale: 1.25 }, { scale: 1, duration: 1 }, 0)
        .fromTo("[data-after]", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1 }, 1)
        .fromTo("[data-caption]", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35 }, 1.9)
        .to({}, { duration: 0.3 });
    });
    document.fonts.ready.then(contextSafe!(() => {
      if (!alive || !matchMedia(MOTION_OK).matches) return;
      const split = SplitText.create("[data-ink]", { type: "words" });
      gsap.from(split.words, { opacity: 0.22, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "[data-ink]", start: "top 78%", end: "bottom 45%", scrub: true } });
    }));
    return () => { alive = false; };
  }, { scope: root });

  return (
    <section ref={root} aria-label="Retouching" className="bg-navy text-ivory">
      <p data-ink className="display gutter mx-auto max-w-[1500px] py-28 text-[clamp(2.25rem,6vw,6.25rem)] lg:py-48">A raw photo is flat on purpose. I decide where the light falls, what stays quiet and which colour you remember</p>
      <div data-stage className="relative h-[280svh] motion-reduce:h-svh">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div data-frame className="absolute inset-0">
            <Image src="/work/pairs/platter-raw.webp" alt="A plate of prawns on a patterned red cloth, straight from the camera" fill sizes="100vw" className="object-cover" />
            <div data-after className="absolute inset-0">
              <Image src="/work/pairs/platter-edit.webp" alt="The same plate after retouching, with the cloth falling into shadow" fill sizes="100vw" className="object-cover" />
            </div>
          </div>
          <div data-caption className="gutter absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-5 bg-gradient-to-t from-black/80 to-transparent pb-10 pt-32">
            <p className="display text-[clamp(2.25rem,5vw,5rem)]">Same plate, after the edit</p>
            <Link href="/retouching" className="bg-ivory px-7 py-4 text-espresso transition-colors hover:bg-camel">Compare more photos</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
