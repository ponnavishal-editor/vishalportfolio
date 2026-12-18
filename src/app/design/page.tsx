import type { Metadata } from "next";
import Image from "next/image";
import Animate from "@/components/Animate";
import DriftColumns from "@/components/DriftColumns";
import Footer from "@/components/Footer";
import Loops from "@/components/Loops";
import Nav from "@/components/Nav";
import { posters, valentine } from "@/lib/site";

export const metadata: Metadata = { title: "Design", description: "Posters, social campaigns and short loops." };

const names = ["Brünit club night poster", "Achari paneer tikka post", "Iced mocha post", "The Curing Tree post", "Search-themed launch teaser", "Burnt garlic fried rice post", "Team post on green", "Vietnamese cold coffee post", "Home fitness story, dark version", "Three days to go teaser", "Home fitness web banner"];
const days = ["Rose Day", "Chocolate Day", "Necklace and ring", "Teddy Day", "Promise Day", "Hug Day", "Kiss Day"];
const lift = ["", "lg:mt-24", "lg:mt-8", "lg:mt-32", "lg:mt-4", "lg:mt-20", "lg:mt-10"];

export default function DesignPage() {
  return (
    <Animate>
      <Nav current="/design" colour="navy" />
      <main id="main">
        <section className="overflow-clip bg-navy px-3 pb-20 pt-28 text-ivory lg:px-6 lg:pb-28 lg:pt-32">
          <h1 className="display mb-10 px-2 text-[clamp(3.5rem,9.6vw,11rem)] lg:mb-12">Posters and posts</h1>
          <DriftColumns columns={4} shots={posters.slice(0, 10)} alts={names} />
        </section>
        <div data-parallax className="relative aspect-[16/9] overflow-hidden lg:aspect-[21/9]">
          <Image src={posters[10].src} alt={names[10]} fill sizes="100vw" className="object-cover" />
        </div>
        <section aria-labelledby="red" className="bg-burgundy py-24 text-ivory lg:py-36">
          <div className="gutter mb-12 grid items-end gap-6 lg:grid-cols-[7fr_5fr]">
            <h2 id="red" className="display text-[clamp(3rem,8vw,8.5rem)]">Seven days of red</h2>
            <p data-rise className="max-w-[40ch] text-xl">A jewellery campaign for Valentine’s week. Each day gets its own post, held together by one red and a small line of type.</p>
          </div>
          <ul tabIndex={0} aria-label="Valentine’s week posts" className="track gutter items-start gap-4 pb-4 lg:gap-6">
            {valentine.map((s, i) => (
              <li key={s.src} className={`w-[68vw] sm:w-[38vw] lg:w-[25vw] ${lift[i]}`}>
                <Image data-reveal src={s.src} width={s.width} height={s.height} alt={`${days[i]} post`} sizes="(min-width:1024px) 25vw, 68vw" className="h-auto w-full" />
                <p className="display mt-3 text-2xl">{days[i]}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="loops" className="gutter bg-taupe py-24 text-espresso lg:py-36">
          <h2 id="loops" className="display mb-12 text-[clamp(3rem,8vw,8.5rem)]">Short loops</h2>
          <Loops />
        </section>
      </main>
      <Footer />
    </Animate>
  );
}
