import Image from "next/image";
import { tools } from "@/lib/site";

/** The programs Vishal works in, each with its own logo. */
export default function Tools() {
  return (
    <section aria-labelledby="tools" className="gutter bg-ivory py-20 text-espresso lg:py-28">
      <h2 id="tools" className="display text-[clamp(3rem,7vw,7.5rem)]">Tools I use</h2>
      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 lg:mt-20 lg:grid-cols-6 lg:gap-x-8">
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
