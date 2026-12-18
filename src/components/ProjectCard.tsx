import Image from "next/image";
import Link from "next/link";
import { swatch } from "@/lib/palette";
import type { Project } from "@/lib/site";

export default function ProjectCard({ project: p, sizes }: { project: Project; sizes: string }) {
  return (
    <Link href={`/work/${p.slug}`} className="chip" style={swatch(p.colour)}>
      <span data-parallax className="relative block aspect-[4/5] overflow-hidden">
        <Image src={p.cover.src} alt="" fill sizes={sizes} className="object-cover" />
      </span>
      <span className="chip-label block flex-1">
        <span className="display block text-[clamp(1.5rem,2.3vw,2.25rem)]">{p.title}</span>
        <span className="mt-1.5 block text-base leading-snug">{p.kind}</span>
      </span>
    </Link>
  );
}
