import type { Metadata } from "next";
import Animate from "@/components/Animate";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import PhotoGrid from "@/components/PhotoGrid";
import SectionHead from "@/components/SectionHead";
import WorkGrid from "@/components/WorkGrid";
import { archive } from "@/lib/site";

export const metadata: Metadata = { title: "Work", description: "Every brand and project, from restaurants to bridal jewellery." };

export default function WorkPage() {
  return (
    <Animate>
      <Nav current="/work" />
      <main id="main" className="gutter page-top pb-20 lg:pb-32">
        <div className="section-head">
          <h1 className="display h-page whitespace-nowrap">The work</h1>
          <p data-intro>Every project is filed under the colour it left behind. Pick one to open the set.</p>
        </div>
        <WorkGrid />
        <section className="pt-20 lg:pt-32">
          <SectionHead title="More from the folders" />
          <PhotoGrid shots={archive} alts={archive.map((_, i) => `Finished photo ${i + 1} of ${archive.length}`)} />
        </section>
      </main>
      <Footer />
    </Animate>
  );
}
