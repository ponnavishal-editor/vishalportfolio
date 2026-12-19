import type { Metadata } from "next";
import Image from "next/image";
import Animate from "@/components/Animate";
import DriftColumns from "@/components/DriftColumns";
import Footer from "@/components/Footer";
import Loops from "@/components/Loops";
import Nav from "@/components/Nav";
import SectionHead from "@/components/SectionHead";
import { designs, posters, valentine } from "@/lib/site";

export const metadata: Metadata = { title: "Design", description: "Posters, social campaigns and short loops." };

const days = ["Rose Day", "Chocolate Day", "Necklace and ring", "Teddy Day", "Promise Day", "Hug Day", "Kiss Day"];

export default function DesignPage() {
  return (
    <Animate>
      <Nav current="/design" colour="navy" />
      <main id="main">
        <section className="gutter page-top overflow-clip bg-navy pb-20 text-ivory lg:pb-32">
          <div className="section-head"><h1 className="display h-page">Posters and posts</h1></div>
          <DriftColumns shots={designs.map((d) => d.shot)} alts={designs.map((d) => d.title)} />
        </section>
        <div data-parallax className="relative aspect-[16/9] overflow-hidden lg:aspect-[21/9]">
          <Image src={posters[10].src} alt="Home fitness web banner" fill sizes="100vw" className="object-cover" />
        </div>
        <section aria-labelledby="red" className="band bg-burgundy text-ivory">
          <SectionHead id="red" title="Seven days of red" className="gutter">
            <p data-rise>A jewellery campaign for Valentine’s week. Each day gets its own post, held together by one red and a small line of type.</p>
          </SectionHead>
          <ul tabIndex={0} aria-label="Valentine’s week posts" className="track gutter items-start gap-4 pb-4 lg:gap-6">
            {valentine.map((s, i) => (
              <li key={s.src} className="w-[68vw] sm:w-[38vw] lg:w-[25vw]">
                <Image data-reveal src={s.src} width={s.width} height={s.height} alt={`${days[i]} post`} sizes="(min-width:1024px) 25vw, 68vw" className="h-auto w-full" />
                <p className="display h-item mt-3">{days[i]}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="loops" className="gutter band bg-taupe text-espresso">
          <SectionHead id="loops" title="Short loops" />
          <Loops />
        </section>
      </main>
      <Footer />
    </Animate>
  );
}
