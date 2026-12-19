import type { Metadata } from "next";
import Animate from "@/components/Animate";
import Compare from "@/components/Compare";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Recolour from "@/components/Recolour";
import Reframed from "@/components/Reframed";
import SectionHead from "@/components/SectionHead";
import { reframed } from "@/lib/site";

export const metadata: Metadata = { title: "Retouching", description: "Raw photos and finished edits, side by side." };

export default function RetouchingPage() {
  return (
    <Animate>
      <Nav current="/retouching" colour="charcoal" />
      <main id="main">
        <Compare />
        <section className="gutter band">
          <SectionHead title="Barely the same photo"><p data-rise>Some jobs go past grading. Each finished piece has the photo it started from underneath.</p></SectionHead>
          <Reframed items={reframed} columns={3} />
        </section>
        <Recolour />
      </main>
      <Footer />
    </Animate>
  );
}
