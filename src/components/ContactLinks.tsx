import { site } from "@/lib/site";

/** Email and phone open the mail and phone apps. Profiles appear once their links are filled in in lib/site.ts. */
export default function ContactLinks({ subject = "", className = "" }: { subject?: string; className?: string }) {
  const direct = [
    ["Email", site.email, `mailto:${site.email}${subject && `?subject=${encodeURIComponent(subject)}`}`],
    ["Phone", site.phone, site.phoneHref],
  ];
  const profiles = [["LinkedIn", site.linkedin], ["Behance", site.behance], ["Instagram", site.instagram]].filter(([, href]) => href);
  return (
    <div className={className}>
      <dl className="grid gap-6 leading-tight">
        {direct.map(([label, text, href]) => (
          <div key={label}>
            <dt className="mb-1.5 text-base">{label}</dt>
            <dd><a href={href} className="underlink">{text.split(/([@.])/).map((part, i) => (i % 2 ? <span key={i} className="firm">{part}</span> : part))}</a></dd>
          </div>
        ))}
      </dl>
      {profiles.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-xl">
          {profiles.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noopener" className="underlink">{label}</a></li>)}
        </ul>
      )}
    </div>
  );
}
