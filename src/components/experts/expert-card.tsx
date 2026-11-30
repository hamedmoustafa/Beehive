import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Expert } from "@/data/mock";
export function Avatar({
  expert,
  size = "",
}: {
  expert: Expert;
  size?: string;
}) {
  return (
    <div className={`avatar ${expert.color} ${size}`} aria-hidden="true">
      {expert.initials}
    </div>
  );
}
export function ExpertCard({ expert }: { expert: Expert }) {
  return (
    <Link
      className="expert-card block no-underline"
      href={`/experts/${expert.id}`}
    >
      <div className="card-top">
        <Avatar expert={expert} />
        <span className="open-icon">
          <ArrowUpRight size={17} />
        </span>
      </div>
      <h3>{expert.name}</h3>
      <p>
        {expert.title} <span className="dot">·</span> {expert.office}
      </p>
      <div className="expertise-label">{expert.capability}</div>
      <div className="chips">
        {expert.industries.map((i) => (
          <span className="chip" key={i}>
            {i}
          </span>
        ))}
      </div>
    </Link>
  );
}
