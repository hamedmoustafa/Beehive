"use client";
import { FolderKanban, Trash2 } from "lucide-react";
import { useBeehive } from "@/components/providers/beehive-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ProjectsView() {
  const { message, form, setForm, submit, submissions, removeSubmission } =
    useBeehive();
  return (
    <>
      <div className="page-head">
        <span className="section-kicker">CONTRIBUTE KNOWLEDGE</span>
        <h1>Submit a project</h1>
        <p className="subtitle">
          Help colleagues discover the work and experience behind our projects.
        </p>
      </div>
      <div className="project-form-grid">
        <section className="panel">
          <h2>Project details</h2>
          <p className="muted">
            Add a link and a little context to get started.
          </p>
          {message && (
            <div className="notice" role="status">
              {message}
            </div>
          )}
          <form className="project-form" onSubmit={submit}>
            <label>
              Project name
              <Input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Retail pricing transformation"
              />
            </label>
            <label>
              Project URL
              <Input
                required
                type="url"
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                placeholder="https://..."
              />
              <small>
                For this prototype, URLs are stored locally and are not opened
                or indexed.
              </small>
            </label>
            <div className="form-grid">
              <label>
                Industry
                <Input
                  required
                  value={form.industry}
                  onChange={(e) =>
                    setForm({ ...form, industry: e.target.value })
                  }
                  placeholder="e.g. Retail"
                />
              </label>
              <label>
                Capability
                <Input
                  required
                  value={form.capability}
                  onChange={(e) =>
                    setForm({ ...form, capability: e.target.value })
                  }
                  placeholder="e.g. Pricing"
                />
              </label>
            </div>
            <Button className="primary" type="submit">
              Submit project
            </Button>
          </form>
        </section>
        <aside className="panel guidance">
          <span className="guidance-icon">
            <FolderKanban size={21} />
          </span>
          <h2>Before you submit</h2>
          <p>
            Share the root folder URL for your Teams site when all its
            subfolders are permitted.
          </p>
          <div className="guidance-rule">
            <strong>Cleanroom exception</strong>
            <p>
              If any subfolders contain cleanroom data, provide only the
              individual folder URLs permitted for access.
            </p>
          </div>
          <p className="small-copy">
            This is a UX prototype. It does not validate permissions or traverse
            folders.
          </p>
        </aside>
      </div>
      {submissions.length > 0 && (
        <section className="result-section">
          <div className="result-heading">
            <h2>
              Saved submissions <span>{submissions.length}</span>
            </h2>
            <p>Available on this device</p>
          </div>
          <div className="project-list">
            {submissions.map((s, i) => (
              <div className="project-row static" key={`${s.url}-${i}`}>
                <span className="project-icon">
                  <FolderKanban size={18} />
                </span>
                <span className="project-title">
                  <strong>{s.name}</strong>
                  <small>
                    {s.industry} · {s.capability}
                  </small>
                </span>
                <button
                  className="icon-button"
                  aria-label={`Remove ${s.name}`}
                  onClick={() => removeSubmission(i)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
