import Animate from "@/components/Animate";
import BrandRail from "@/components/BrandRail";
import Develop from "@/components/Develop";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import PosterFan from "@/components/PosterFan";

export default function Home() {
  return (
    <Animate>
      <Hero />
      <main id="main" className="relative z-10">
        <BrandRail />
        <Develop />
        <PosterFan />
      </main>
      <Footer />
    </Animate>
  );
}
