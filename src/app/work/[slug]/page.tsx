import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Animate from "@/components/Animate";
import DriftColumns from "@/components/DriftColumns";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Reframed from "@/components/Reframed";
import Slider from "@/components/Slider";
import { swatch } from "@/lib/palette";
import { pairs, projects, reframed } from "@/lib/site";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((q) => q.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = projects[i], next = projects[(i + 1) % projects.length];
  const before = pairs.filter((q) => q.project === slug), rebuilt = reframed.filter((q) => q.project === slug);
  const rest = p.shots.filter((s) => s !== p.cover);

  return (
    <Animate>
      <Nav current="/work" colour={p.colour} />
      <div style={swatch(p.colour)}>
        <header className="grid pt-16 lg:h-svh lg:min-h-[38rem] lg:grid-cols-[7fr_5fr]">
          <div className="gutter flex flex-col justify-between gap-10 pb-10 pt-12 lg:pb-12 lg:pt-16">
            <h1 className="display break-words text-[clamp(3.5rem,10.5vw,11rem)]">{p.title}</h1>
            <div className="grid gap-4 sm:grid-cols-[3fr_2fr] sm:items-end">
              <p data-intro className="max-w-[36ch] text-[clamp(1.2rem,1.6vw,1.5rem)] leading-snug">{p.summary}</p>
              <p data-intro>{p.kind}<br />{p.year}</p>
            </div>
          </div>
          <div data-parallax className="relative overflow-hidden max-lg:aspect-[4/5]">
            <Image src={p.cover.src} alt={`${p.title}, lead image`} fill preload sizes="(min-width:1024px) 42vw, 100vw" className="object-cover" />
          </div>
        </header>
        <main id="main" className="overflow-clip px-3 pb-28 pt-3 lg:px-6 lg:pb-44 lg:pt-28">
          <DriftColumns level="all" columns={p.columns} shots={rest} alts={rest.map((_, n) => `${p.title}, image ${n + 2} of ${p.shots.length}`)} />
          {before.length + rebuilt.length > 0 && (
            <section className="pt-28 lg:pt-44">
              <h2 className="display mb-10 text-[clamp(2.75rem,7vw,7rem)] lg:mb-16">Before the edit</h2>
              {before.length > 0 && (
                <div className={`grid gap-x-6 gap-y-14 ${before.length > 1 ? "lg:grid-cols-2" : ""}`}>
                  {before.map((q) => (
                    <div key={q.id}>
                      <Slider pair={q} className="h-[65svh] lg:h-[82svh]" sizes={before.length > 1 ? "(min-width:1024px) 50vw, 100vw" : "100vw"} />
                      <p className="mt-4 max-w-[52ch]">{q.note}</p>
                    </div>
                  ))}
                </div>
              )}
              {rebuilt.length > 0 && <Reframed items={rebuilt} columns={2} />}
            </section>
          )}
        </main>
      </div>
      <Link href={`/work/${next.slug}`} data-parallax className="relative grid h-[80svh] place-items-center overflow-hidden text-ivory">
        <Image src={next.cover.src} alt="" fill sizes="100vw" className="object-cover" />
        <span aria-hidden className="absolute inset-0 bg-black/50" />
        <span className="gutter relative text-center"><span className="mb-3 block text-xl">Next project</span><span className="display block text-[clamp(3.25rem,11vw,11.5rem)]">{next.title}</span></span>
      </Link>
      <Footer />
    </Animate>
  );
}
