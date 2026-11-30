"use client";
import {
  FolderKanban,
  ChevronRight,
  MapPin,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";
import { type Expert } from "@/data/mock";
import { useBeehive } from "@/components/providers/beehive-provider";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/experts/expert-card";

export function ExpertProfileView({ expert: selected }: { expert: Expert }) {
  const { go, search, message, setMessage } = useBeehive();
  return (
    <>
      <button className="back-link" onClick={() => go("search")}>
        ‹ &nbsp; Back to search
      </button>
      <section className="profile-hero">
        <Avatar expert={selected} size="large" />
        <div className="profile-main">
          <span className="section-kicker">EXPERT PROFILE</span>
          <h1>{selected.name}</h1>
          <p>
            {selected.title} <span className="dot">·</span>{" "}
            {selected.capability}
          </p>
          <div className="profile-meta">
            <span>
              <MapPin size={15} /> {selected.office} office
            </span>
            <span>
              <BriefcaseBusiness size={15} /> {selected.capability}
            </span>
          </div>
        </div>
        <Button
          className="primary"
          onClick={() =>
            setMessage(
              "Contact is simulated in this prototype; no message was sent.",
            )
          }
        >
          <Mail size={17} /> Contact expert
        </Button>
      </section>
      {message && (
        <div className="notice" role="status">
          {message}
        </div>
      )}
      <div className="profile-grid">
        <section className="panel">
          <span className="section-kicker">ABOUT</span>
          <h2>Experience that matters</h2>
          <p className="body-copy">{selected.bio}</p>
          <h3 className="minor-title">Capabilities & skills</h3>
          <div className="chips">
            {selected.skills.map((s) => (
              <span className="chip purple-chip" key={s}>
                {s}
              </span>
            ))}
          </div>
          <h3 className="minor-title">Industries</h3>
          <div className="chips">
            {selected.industries.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </section>
        <section className="panel">
          <span className="section-kicker">SUPPORTING EXPERIENCE</span>
          <h2>Related projects</h2>
          <p className="muted">Explore work connected to this expert.</p>
          <div className="related-list">
            {selected.projects.map((p) => (
              <button key={p} onClick={() => search(p)}>
                <span className="project-icon">
                  <FolderKanban size={18} />
                </span>
                <strong>{p}</strong>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
