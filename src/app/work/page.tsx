import type { Metadata } from "next";
import Animate from "@/components/Animate";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import WorkGrid from "@/components/WorkGrid";

export const metadata: Metadata = { title: "Work", description: "Every brand and project, from restaurants to bridal jewellery." };

export default function WorkPage() {
  return (
    <Animate>
      <Nav current="/work" />
      <main id="main" className="gutter pb-28 pt-28 lg:pt-32">
        <div className="mb-10 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="display whitespace-nowrap text-[clamp(3.75rem,11.5vw,12.5rem)]">The work</h1>
          <p data-intro className="max-w-[34ch] text-xl lg:pb-5">Every project is filed under the colour it left behind. Pick one to open the set.</p>
        </div>
        <WorkGrid />
      </main>
      <Footer />
    </Animate>
  );
}
