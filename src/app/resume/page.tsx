import type { Metadata } from "next";
import Image from "next/image";
import Animate from "@/components/Animate";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Resume", description: "Resume and experience letters of Ponna Vishal, photo editor and graphic designer." };

/** Phone PDF viewers often stop at page one, so every page is shown here as an image. Update these with the PDF. */
const sheets = [
  { id: "resume", title: "Resume", alt: "Resume of Ponna Vishal, photo editor and graphic designer", width: 1800, height: 2545 },
  { id: "pakanati-letter", title: "Pakanati Studios letter", alt: "Experience letter from Pakanati Studios", width: 1207, height: 1765 },
  { id: "global-ads-letter", title: "Global Ads Studio letter", alt: "Experience letter from Global Ads Studio", width: 1058, height: 1587 },
];

export default function ResumePage() {
  return (
    <Animate>
      <Nav current="/resume" />
      <main id="main" className="gutter page-top pb-20 lg:pb-32">
        <div className="section-head">
          <h1 className="display h-page">Resume</h1>
          <a data-intro href={site.resume} download className="self-start bg-espresso px-7 py-4 text-ivory transition-colors hover:bg-burgundy lg:self-auto lg:!pb-4">Download the PDF</a>
        </div>
        <div className="mx-auto flex max-w-[56rem] flex-col gap-16 lg:gap-24">
          {sheets.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-24">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 id={`${s.id}-title`} className="display h-item">{s.title}</h2>
                <a href={`/resume/${s.id}.webp`} target="_blank" rel="noopener" aria-label={`Open ${s.title} full size`} className="underlink">Open full size</a>
              </div>
              <Image src={`/resume/${s.id}.webp`} alt={s.alt} width={s.width} height={s.height} priority={i === 0} quality={75} sizes="(min-width: 60rem) 56rem, 100vw" className="h-auto w-full border border-espresso/15" />
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </Animate>
  );
}
