"use client";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Link2, Plus, Trash2 } from "lucide-react";

type Scope = "root" | "permitted";
export function ProjectUrlCard() {
  const [scope, setScope] = useState<Scope>("root");
  const [urls, setUrls] = useState<string[]>([""]);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  function selectScope(next: Scope) {
    setScope(next);
    setUrls([""]);
    setError("");
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    const normalized = urls.map((url) => url.trim());
    if (
      normalized.some((url) => {
        try {
          return new URL(url).protocol !== "https:";
        } catch {
          return true;
        }
      })
    ) {
      setError("Enter a valid HTTPS URL for each folder.");
      return;
    }
    if (
      new Set(normalized.map((url) => url.toLowerCase())).size !==
      normalized.length
    ) {
      setError("Each folder URL must be different.");
      return;
    }
    setError("");
    setSubmitted(true);
  }
  if (submitted)
    return (
      <div className="adaptive-card card-confirmation" role="status">
        <CheckCircle2 aria-hidden="true" />
        <div>
          <h3>URL format check complete</h3>
          <p>
            Your{" "}
            {scope === "root"
              ? "root folder URL has"
              : "permitted folder URLs have"}{" "}
            a valid HTTPS format for this preview.
          </p>
          <p className="card-helper">
            This preview does not send, save, or access the URLs, and does not
            check permissions.
          </p>
          <button
            className="kf-button outline"
            onClick={() => {
              setSubmitted(false);
              setUrls([""]);
            }}
          >
            Start again
          </button>
        </div>
      </div>
    );
  return (
    <form className="adaptive-card" onSubmit={submit} noValidate>
      <div className="card-heading">
        <span className="card-icon">
          <Link2 size={20} />
        </span>
        <div>
          <h3>Share your project folders</h3>
          <p>Help make project knowledge easier to find.</p>
        </div>
      </div>
      <div className="card-guidance">
        <strong>Before you begin</strong>
        <p>
          Share only the root folder URL for your Teams site. Subfolders can be
          traversed from there.
        </p>
        <p>
          <strong>Cleanroom exception:</strong> If any subfolders contain
          cleanroom data, do not provide the root folder URL. Instead, provide
          URLs only for individual folders permitted for traversal.
        </p>
      </div>
      <fieldset className="card-fieldset">
        <legend>Which folders can be shared?</legend>
        <label className="card-radio">
          <input
            type="radio"
            name="scope"
            checked={scope === "root"}
            onChange={() => selectScope("root")}
          />
          <span>All subfolders are permitted</span>
        </label>
        <label className="card-radio">
          <input
            type="radio"
            name="scope"
            checked={scope === "permitted"}
            onChange={() => selectScope("permitted")}
          />
          <span>Some subfolders contain cleanroom data</span>
        </label>
      </fieldset>
      <div className="card-inputs">
        {urls.map((url, index) => (
          <div className="card-url-row" key={index}>
            <label htmlFor={`folder-url-${index}`}>
              {scope === "root"
                ? "Root folder URL"
                : `Permitted folder URL ${index + 1}`}
              <input
                id={`folder-url-${index}`}
                type="url"
                autoComplete="off"
                placeholder="https://..."
                value={url}
                onChange={(e) => {
                  setUrls(
                    urls.map((item, i) =>
                      i === index ? e.target.value : item,
                    ),
                  );
                  setError("");
                }}
                aria-invalid={!!error}
              />
            </label>
            {scope === "permitted" && urls.length > 1 && (
              <button
                className="card-remove"
                type="button"
                aria-label={`Remove permitted folder URL ${index + 1}`}
                onClick={() => setUrls(urls.filter((_, i) => i !== index))}
              >
                <Trash2 size={17} />
              </button>
            )}
          </div>
        ))}
        {scope === "permitted" && (
          <button
            type="button"
            className="card-inline-action"
            onClick={() => setUrls([...urls, ""])}
          >
            <Plus size={16} /> Add another permitted folder
          </button>
        )}
      </div>
      {error && (
        <p className="card-error" role="alert">
          {error}
        </p>
      )}
      <div className="card-actions">
        <button className="kf-button primary" type="submit">
          Submit URLs
        </button>
      </div>
    </form>
  );
}
