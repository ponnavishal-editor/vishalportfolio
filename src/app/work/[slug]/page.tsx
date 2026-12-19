import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Animate from "@/components/Animate";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Reframed from "@/components/Reframed";
import SectionHead from "@/components/SectionHead";
import Slider from "@/components/Slider";
import { swatch } from "@/lib/palette";
import Gallery from "@/components/Gallery";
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
      <div className="weave" style={swatch(p.colour)}>
        <header className="grid pt-16 lg:h-svh lg:min-h-[38rem] lg:grid-cols-[7fr_5fr]">
          <div className="gutter flex flex-col justify-between gap-10 pb-10 pt-12 lg:pb-12 lg:pt-16">
            <h1 className="display h-page break-words">{p.title}</h1>
            <div className="grid gap-4 sm:grid-cols-[3fr_2fr] sm:items-end">
              <p data-intro className="max-w-[40ch] text-xl">{p.summary}</p>
              <p data-intro>{p.kind}<br />{p.year}</p>
            </div>
          </div>
          <div data-parallax className="relative overflow-hidden max-lg:aspect-[4/5]">
            <Image src={p.cover.src} alt={`${p.title}, lead image`} fill preload sizes="(min-width:1024px) 42vw, 100vw" className="object-cover" />
          </div>
        </header>
        <main id="main" className="gutter band overflow-clip">
          <dl aria-label="Project details" className="mb-14 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-current/30 pt-7 lg:mb-20 lg:grid-cols-5">
            {([["Client", p.client], ["Year", p.year], ["Category", p.category], ["Software", p.software], ["My role", p.role]] as const).map(([t, d]) => (
              <div key={t} data-intro><dt className="opacity-70">{t}</dt><dd className="mt-1 text-xl">{d}</dd></div>
            ))}
          </dl>
          <Gallery shots={rest} alts={rest.map((_, n) => `${p.title}, image ${n + 2} of ${p.shots.length}`)} first={rest.length > 18 ? 15 : rest.length} total={p.shots.length} />
          {before.length + rebuilt.length > 0 && (
            <section className="pt-20 lg:pt-32">
              <SectionHead title="Before the edit" />
              {before.length > 0 && (
                <div className={`grid gap-x-6 gap-y-14 ${before.length >= 9 && before.length % 3 === 0 ? "lg:grid-cols-3" : before.length > 1 ? "lg:grid-cols-2" : ""}`}>
                  {before.map((q) => (
                    <div key={q.id}>
                      <Slider pair={q} className="aspect-[4/5]" sizes={before.length >= 9 ? "(min-width:1024px) 34vw, 100vw" : before.length > 1 ? "(min-width:1024px) 50vw, 100vw" : "100vw"} />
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
        <span className="gutter relative text-center"><span className="mb-3 block text-xl">Next project</span><span className="display h-page block">{next.title}</span></span>
      </Link>
      <Footer />
    </Animate>
  );
}
