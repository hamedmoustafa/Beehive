"use client";
import { ArrowUpRight, Search, FolderKanban, ChevronRight } from "lucide-react";
import { experts, projects } from "@/data/mock";
import { useBeehive } from "@/components/providers/beehive-provider";
import { ExpertCard } from "@/components/experts/expert-card";

export function DashboardView() {
  const { go, search, query, setQuery, items } = useBeehive();
  return (
    <div className="dashboard">
      <div className="heading-row">
        <div>
          <h1>Good morning, Alex</h1>
          <p className="subtitle">
            The right expertise is closer than you think.
          </p>
        </div>
      </div>
      <section className="hero">
        <div className="hero-copy">
          <h2>Find expertise across the firm.</h2>
          <p>
            Connect with colleagues, explore their experience, and build on work
            already done across the firm.
          </p>
          <form
            className="hero-search"
            onSubmit={(e) => {
              e.preventDefault();
              search(query);
            }}
          >
            <Search size={20} />
            <input
              aria-label="Search Beehive"
              placeholder="Search expertise, people, or projects"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
          <div className="popular">
            Popular: <button onClick={() => search("pricing")}>Pricing</button>
            <button onClick={() => search("retail")}>Retail</button>
            <button onClick={() => search("transformation")}>
              Transformation
            </button>
          </div>
        </div>
      </section>
      <div className="dashboard-grid">
        <section className="panel experience-panel">
          <div className="section-head">
            <div>
              <h2>My experience</h2>
            </div>
            <button className="text-link" onClick={() => go("experience")}>
              Manage <ArrowUpRight size={15} />
            </button>
          </div>
          <p className="muted">Your industry experience at a glance.</p>
          <div className="distribution">
            {items.map((i, index) => (
              <div className="dist-row" key={index}>
                <div>
                  <span>{i.name}</span>
                  <strong>{i.percent}%</strong>
                </div>
                <div className="bar">
                  <span style={{ width: `${Math.min(i.percent, 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="profile-foot">
            <span>Profile allocation</span>
            <strong>
              {items.reduce((a, b) => a + Number(b.percent), 0)}% total
            </strong>
          </div>
        </section>
        <section className="recommended">
          <div className="section-head">
            <div>
              <h2>Recommended experts</h2>
              <p className="muted">A few colleagues to get you started.</p>
            </div>
            <button className="text-link" onClick={() => go("recommendations")}>
              View all <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="expert-grid">
            {experts.slice(0, 2).map((e) => (
              <ExpertCard key={e.id} expert={e} />
            ))}
          </div>
        </section>
      </div>
      <section className="recent">
        <div className="section-head">
          <div>
            <h2>Recent projects</h2>
          </div>
          <button className="text-link" onClick={() => go("search")}>
            Explore all <ArrowUpRight size={15} />
          </button>
        </div>
        <div className="project-list">
          {projects.slice(0, 2).map((p) => (
            <button
              className="project-row"
              key={p.name}
              onClick={() => search(p.name)}
            >
              <span className="project-icon">
                <FolderKanban size={19} />
              </span>
              <span className="project-title">
                <strong>{p.name}</strong>
                <small>
                  {p.tag} · {p.place}
                </small>
              </span>
              <ChevronRight size={18} />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
