"use client";

import { useState } from "react";
import { FileText, MapPin, UsersRound } from "lucide-react";

const sampleExperts = [
  { name: "Sarah Johnson", title: "Principal", office: "Dubai", initials: "SJ" },
  { name: "Ahmed Hassan", title: "Partner", office: "Riyadh", initials: "AH" },
  { name: "Jane Smith", title: "Manager", office: "Dubai", initials: "JS" },
  { name: "Omar Khalil", title: "Principal", office: "Abu Dhabi", initials: "OK" },
];

export function ExpertResults() {
  const [notice, setNotice] = useState("");
  const [layout, setLayout] = useState<"list" | "cards">("list");
  return (
    <section className="expert-results" aria-label="Sample ranked expert results">
      <div className="expert-results-head">
        <span className="expert-results-icon"><UsersRound size={19} aria-hidden="true" /></span>
        <div><h3>Expert matches</h3><p>Sample ranked results · {sampleExperts.length} people</p></div>
      </div>
      <div className="result-layout-picker" role="group" aria-label="Compare result designs">
        <span>Compare designs</span>
        <button type="button" aria-pressed={layout === "list"} onClick={() => setLayout("list")}>List</button>
        <button type="button" aria-pressed={layout === "cards"} onClick={() => setLayout("cards")}>Cards</button>
      </div>
      <ol className={layout === "list" ? "expert-results-list" : "expert-results-list expert-results-grid"}>
        {sampleExperts.map((expert, index) => (
          <li key={expert.name} style={{ "--card-index": index } as React.CSSProperties}>
            <span className="expert-result-avatar" aria-hidden="true">{expert.initials}</span>
            <div className="expert-result-person"><strong>{expert.name}</strong><span>{expert.title}</span><small><MapPin size={13} aria-hidden="true" />{expert.office}</small></div>
            <button type="button" aria-label={`Request sample resume for ${expert.name}`} onClick={() => setNotice(`Resume request for ${expert.name} is a preview only.`)}><FileText size={15} aria-hidden="true" /> Resume</button>
          </li>
        ))}
      </ol>
      {notice && <p className="expert-results-notice" role="status">{notice}</p>}
      <p className="expert-results-footer">Fictional examples. Contact details and resumes are not connected.</p>
    </section>
  );
}
