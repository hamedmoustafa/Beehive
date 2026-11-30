"use client";
import { Users } from "lucide-react";
import { experts } from "@/data/mock";
import { ExpertCard } from "@/components/experts/expert-card";

export function RecommendationsView() {
  return (
    <>
      <div className="page-head">
        <span className="section-kicker">PEOPLE TO KNOW</span>
        <h1>Recommended experts</h1>
        <p className="subtitle">
          Explore a few colleagues and the experience they bring.
        </p>
      </div>
      <div className="info-banner">
        <span>
          <Users size={18} />
        </span>
        <p>These sample recommendations are curated for the prototype.</p>
      </div>
      <div className="expert-grid search-grid recommendations-grid">
        {experts.map((e) => (
          <ExpertCard key={e.id} expert={e} />
        ))}
      </div>
    </>
  );
}
