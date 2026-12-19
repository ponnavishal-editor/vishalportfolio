import type { ReactNode } from "react";

/** Every section opens the same way: the heading on the left, an optional note or link on the right. */
export default function SectionHead({ id, title, children, className = "" }: { id?: string; title: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`section-head ${className}`}>
      <h2 id={id} className="display h-section">{title}</h2>
      {children}
    </div>
  );
}
