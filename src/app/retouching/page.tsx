import type { Metadata } from "next";
import Animate from "@/components/Animate";
import Compare from "@/components/Compare";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Recolour from "@/components/Recolour";
import Reframed from "@/components/Reframed";
import { reframed } from "@/lib/site";

export const metadata: Metadata = { title: "Retouching", description: "Raw photos and finished edits, side by side." };

export default function RetouchingPage() {
  return (
    <Animate>
      <Nav current="/retouching" colour="charcoal" />
      <main id="main">
        <Compare />
        <section className="gutter py-28 lg:py-44">
          <h2 className="display mb-6 max-w-[14ch] text-[clamp(3rem,8.6vw,9.5rem)]">Barely the same photo</h2>
          <p data-rise className="mb-14 max-w-[44ch] text-xl lg:mb-24">Some jobs go past grading. Each finished piece has the photo it started from underneath.</p>
          <Reframed items={reframed} columns={3} />
        </section>
        <Recolour />
      </main>
      <Footer />
    </Animate>
  );
}
