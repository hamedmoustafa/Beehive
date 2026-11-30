"use client";
import {
  Search,
  FolderKanban,
  SlidersHorizontal,
  FileText,
  X,
} from "lucide-react";
import { useBeehive } from "@/components/providers/beehive-provider";
import { ExpertCard } from "@/components/experts/expert-card";

export function SearchView() {
  const { query, setQuery, filter, setFilter, results } = useBeehive();
  return (
    <>
      <div className="page-head">
        <span className="section-kicker">DISCOVER</span>
        <h1>Find what you need.</h1>
        <p className="subtitle">
          Search across people, projects and resources.
        </p>
      </div>
      <div className="search-box">
        <Search size={21} />
        <input
          autoFocus
          aria-label="Search people, projects and resources"
          placeholder="Try pricing, retail, or transformation"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            className="icon-button"
            aria-label="Clear search"
            onClick={() => setQuery("")}
          >
            <X size={18} />
          </button>
        )}
      </div>
      <div className="filters">
        <div className="filter-tabs">
          {["All", "People", "Projects", "Resources"].map((f) => (
            <button
              className={filter === f ? "selected" : ""}
              aria-pressed={filter === f}
              key={f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <span>
          <SlidersHorizontal size={16} />{" "}
          {filter === "People"
            ? results.experts.length
            : filter === "Projects"
              ? results.projects.length
              : filter === "Resources"
                ? results.resources.length
                : results.experts.length +
                  results.projects.length +
                  results.resources.length}{" "}
          results
        </span>
      </div>
      {(filter === "All" || filter === "People") && (
        <section className="result-section">
          <div className="result-heading">
            <h2>
              People <span>{results.experts.length}</span>
            </h2>
            <p>Find colleagues with relevant experience</p>
          </div>
          <div className="expert-grid search-grid">
            {results.experts.map((e) => (
              <ExpertCard key={e.id} expert={e} />
            ))}
          </div>
          {!results.experts.length && (
            <p className="empty">No people found. Try a broader search.</p>
          )}
        </section>
      )}
      {(filter === "All" || filter === "Projects") && (
        <section className="result-section">
          <div className="result-heading">
            <h2>
              Projects <span>{results.projects.length}</span>
            </h2>
            <p>Explore related work from across the firm</p>
          </div>
          <div className="project-list">
            {results.projects.map((p) => (
              <div className="project-row static" key={p.name}>
                <span className="project-icon">
                  <FolderKanban size={19} />
                </span>
                <span className="project-title">
                  <strong>{p.name}</strong>
                  <small>
                    {p.description} · {p.place}
                  </small>
                </span>
                <span className="chip">{p.tag}</span>
              </div>
            ))}
          </div>
          {!results.projects.length && (
            <p className="empty">No projects found.</p>
          )}
        </section>
      )}
      {(filter === "All" || filter === "Resources") && (
        <section className="result-section">
          <div className="result-heading">
            <h2>
              Resources <span>{results.resources.length}</span>
            </h2>
            <p>Useful starting points for your work</p>
          </div>
          <div className="project-list">
            {results.resources.map((r) => (
              <div className="project-row static" key={r.name}>
                <span className="project-icon resource-icon">
                  <FileText size={19} />
                </span>
                <span className="project-title">
                  <strong>{r.name}</strong>
                  <small>
                    {r.type} · {r.description}
                  </small>
                </span>
                <span className="chip">{r.tag}</span>
              </div>
            ))}
          </div>
          {!results.resources.length && (
            <p className="empty">No resources found.</p>
          )}
        </section>
      )}
    </>
  );
}
