import { site } from "@/lib/site";

export default function ContactLinks({ subject = "", className = "" }: { subject?: string; className?: string }) {
  const links = [
    [site.email, site.email && `mailto:${site.email}${subject && `?subject=${encodeURIComponent(subject)}`}`],
    [site.phone, site.phone && site.phoneHref],
    ["Instagram", site.instagram],
    ["Behance", site.behance],
  ].filter(([, href]) => href);
  return (
    <ul className={className}>
      {links.map(([label, href]) => <li key={label}><a href={href} className="underlink">{label.split(/([@.])/).map((part, i) => (i % 2 ? <span key={i} className="firm">{part}</span> : part))}</a></li>)}
    </ul>
  );
}
