import Animate from "@/components/Animate";
import BrandRail from "@/components/BrandRail";
import Develop from "@/components/Develop";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import PictureWall from "@/components/PictureWall";
import PosterFan from "@/components/PosterFan";
import Tools from "@/components/Tools";

export default function Home() {
  return (
    <Animate>
      <Hero />
      <main id="main" className="relative z-10">
        <BrandRail />
        <PictureWall />
        <Develop />
        <Tools />
        <PosterFan />
      </main>
      <Footer />
    </Animate>
  );
}
