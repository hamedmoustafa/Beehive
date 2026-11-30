"use client";
import { Sparkles, BriefcaseBusiness, Plus, Trash2 } from "lucide-react";

import { useBeehive } from "@/components/providers/beehive-provider";
import { Button } from "@/components/ui/button";

export function ExperienceView() {
  const {
    items,
    draft,
    setDraft,
    editing,
    setEditing,
    total,
    newIndustry,
    setNewIndustry,
    message,
    setMessage,
    saveExperience,
  } = useBeehive();
  return (
    <>
      <div className="page-head split">
        <div>
          <span className="section-kicker">YOUR PROFILE</span>
          <h1>My experience</h1>
          <p className="subtitle">
            Help colleagues discover your expertise by keeping your profile up
            to date.
          </p>
        </div>
        {!editing && (
          <Button
            className="primary"
            onClick={() => {
              setDraft(items.map((i) => ({ ...i })));
              setEditing(true);
              setMessage("");
            }}
          >
            Edit experience
          </Button>
        )}
      </div>
      <div className="info-banner">
        <span>
          <Sparkles size={18} />
        </span>
        <p>
          <strong>Your experience tells your story.</strong> These allocations
          are illustrative and saved only on this device.
        </p>
      </div>
      {message && (
        <div className="notice" role="status">
          {message}
        </div>
      )}
      <section className="panel edit-panel">
        <div className="section-head">
          <div>
            <span className="section-kicker">EXPERIENCE BREAKDOWN</span>
            <h2>Industry distribution</h2>
            <p className="muted">
              Adjust the areas that best represent your experience.
            </p>
          </div>
          <div className={`total ${total === 100 ? "complete" : ""}`}>
            <span>TOTAL ALLOCATION</span>
            <strong>
              {editing
                ? total
                : items.reduce((a, b) => a + Number(b.percent), 0)}
              %
            </strong>
          </div>
        </div>
        <div className="table-head">
          <span>INDUSTRY</span>
          <span>ALLOCATION</span>
          <span></span>
        </div>
        {(editing ? draft : items).map((item, index) => (
          <div className="allocation-row" key={index}>
            <div className="allocation-name">
              <span className="industry-icon">
                <BriefcaseBusiness size={17} />
              </span>
              {editing ? (
                <input
                  aria-label={`Industry ${index + 1}`}
                  value={item.name}
                  onChange={(e) =>
                    setDraft(
                      draft.map((x, i) =>
                        i === index ? { ...x, name: e.target.value } : x,
                      ),
                    )
                  }
                />
              ) : (
                <strong>{item.name}</strong>
              )}
            </div>
            <div className="allocation-value">
              {editing ? (
                <>
                  <input
                    aria-label={`${item.name} percentage`}
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    value={item.percent}
                    onChange={(e) =>
                      setDraft(
                        draft.map((x, i) =>
                          i === index
                            ? { ...x, percent: Number(e.target.value) }
                            : x,
                        ),
                      )
                    }
                  />
                  <span>%</span>
                </>
              ) : (
                <>
                  <div className="bar">
                    <span style={{ width: `${item.percent}%` }} />
                  </div>
                  <strong>{item.percent}%</strong>
                </>
              )}
            </div>
            {editing ? (
              <button
                className="icon-button"
                aria-label={`Remove ${item.name}`}
                onClick={() => setDraft(draft.filter((_, i) => i !== index))}
              >
                <Trash2 size={17} />
              </button>
            ) : (
              <span />
            )}
          </div>
        ))}
        {editing && (
          <div className="add-row">
            <input
              aria-label="New industry"
              placeholder="Add an industry"
              value={newIndustry}
              onChange={(e) => setNewIndustry(e.target.value)}
            />
            <button
              className="secondary"
              onClick={() => {
                if (newIndustry.trim()) {
                  setDraft([
                    ...draft,
                    { name: newIndustry.trim(), percent: 0 },
                  ]);
                  setNewIndustry("");
                }
              }}
            >
              <Plus size={16} /> Add industry
            </button>
          </div>
        )}
        <div className="allocation-note">
          {(editing
            ? total
            : items.reduce((a, b) => a + Number(b.percent), 0)) < 100
            ? `${100 - (editing ? total : items.reduce((a, b) => a + Number(b.percent), 0))}% remains unallocated. You can save a draft and complete it later.`
            : "Your allocation is complete."}
        </div>
        {editing && (
          <div className="form-actions">
            <button
              className="secondary"
              onClick={() => {
                setDraft(items);
                setEditing(false);
                setMessage("");
              }}
            >
              Discard changes
            </button>
            <Button className="primary" onClick={saveExperience}>
              Save experience
            </Button>
          </div>
        )}
      </section>
    </>
  );
}
