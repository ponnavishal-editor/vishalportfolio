import Image from "next/image";
import { tools } from "@/lib/site";
import SectionHead from "./SectionHead";

/** The programs Vishal works in, each with its own logo. */
export default function Tools() {
  return (
    <section aria-labelledby="tools" className="gutter band bg-ivory text-espresso">
      <SectionHead id="tools" title="Tools I use" />
      <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-8">
        {tools.map((t) => (
          <li key={t.name} data-rise className="flex flex-col items-center gap-5 text-center">
            <Image src={t.logo} alt="" width={160} height={160} unoptimized className="h-auto w-[clamp(5rem,8vw,8.5rem)]" />
            <span className="text-lg leading-tight lg:text-xl">{t.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
