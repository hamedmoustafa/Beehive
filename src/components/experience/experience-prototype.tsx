"use client";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from "react";
import {
  AlertCircle,
  FileUp,
  X,
  BriefcaseBusiness,
  UserRound,
  ListChecks,
} from "lucide-react";

import {
  categories,
  clone,
  defaults,
  redistribute,
  storageKey,
  sum,
  updateLinks,
  type Allocation,
  type Category,
  type Data,
  type Entry,
} from "@/lib/experience";

export function ExperiencePrototype() {
  const [data, setData] = useState<Data>(() => clone(defaults));
  const [saved, setSaved] = useState<Data>(() => clone(defaults));
  const [section, setSection] = useState<"reported" | "self">("reported");
  const [category, setCategory] = useState<Category>("Topics");
  const [query, setQuery] = useState("");
  const [edited, setEdited] = useState<Set<string>>(new Set());
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [source, setSource] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [review, setReview] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored) as Data;
        if (parsed.allocations && parsed.entries) {
          setData(parsed);
          setSaved(clone(parsed));
        }
      }
    } catch {}
  }, []);
  useEffect(() => {
    if (!source && !review) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSource(null);
        setReview(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [source, review]);
  const rows = data.allocations[category];
  const pending = rows.filter((r) => r.target !== r.applied).length;
  const dirty = JSON.stringify(data) !== JSON.stringify(saved);
  const setRows = (updated: Allocation[]) =>
    setData((d) => ({
      ...d,
      allocations: { ...d.allocations, [category]: updated },
    }));
  const changeTarget = (index: number, value: string) => {
    const n = value === "" ? NaN : Number(value);
    setRows(rows.map((r, i) => (i === index ? { ...r, target: n } : r)));
    setEdited((prev) => new Set(prev).add(rows[index].name));
    setError("");
    setNotice("");
  };
  const rebalance = () => {
    if (
      rows.some(
        (r) =>
          !Number.isFinite(r.target) ||
          r.target < 0 ||
          r.target > 100 ||
          r.target * 2 !== Math.round(r.target * 2) ||
          (r.selfYears && r.target < 0.5),
      )
    ) {
      setError(
        "Enter values from 0 to 100 in increments of 0.5%. Linked experience must remain at or above 0.5%.",
      );
      return;
    }
    const next = redistribute(rows, edited);
    if (!next) {
      setError(
        "These target values cannot be rebalanced to 100%. Adjust one or more targets and try again.",
      );
      return;
    }
    setRows(next);
    setEdited(new Set());
    setNotice(
      "Remaining items rebalanced to 100%. Save to apply your changes.",
    );
    setError("");
  };
  const restore = () => {
    const original = defaults.allocations[category].map((r) => ({ ...r }));
    const linked = data.entries.filter((e) => e.category === category);
    for (const row of original)
      row.selfYears =
        linked
          .filter((e) => e.name.trim().toLowerCase() === row.name.toLowerCase())
          .reduce((n, e) => n + Number(e.years), 0) || undefined;
    for (const entry of linked)
      if (
        !original.some(
          (r) => r.name.toLowerCase() === entry.name.trim().toLowerCase(),
        )
      )
        original.push({
          name: entry.name.trim(),
          applied: 0,
          target: 0.5,
          selfYears: Number(entry.years),
        });
    const next = redistribute(
      original,
      new Set(original.filter((r) => r.applied === 0).map((r) => r.name)),
    );
    if (!next) {
      setError(
        "There are too many linked items to restore the calculated allocation.",
      );
      return;
    }
    setRows(next);
    setEdited(new Set());
    setNotice("Calculated allocation restored. Save to keep your changes.");
    setError("");
  };
  const save = () => {
    if (
      categories.some((c) =>
        data.allocations[c].some((r) => r.target !== r.applied),
      )
    ) {
      setError("Rebalance pending target changes before saving.");
      return;
    }
    if (
      section === "self" ||
      JSON.stringify(data.entries) !== JSON.stringify(saved.entries)
    ) {
      if (
        data.entries.some(
          (e) =>
            !e.name.trim() ||
            !e.years.trim() ||
            !Number.isFinite(Number(e.years)) ||
            Number(e.years) <= 0 ||
            (e.start && !/^\d{4}$/.test(e.start)) ||
            (e.end && !/^\d{4}$/.test(e.end)) ||
            (e.start && e.end && Number(e.end) < Number(e.start)),
        )
      ) {
        setError(
          "Enter an experience item, a positive number of years, and a category. Years must be four digits, with the end year no earlier than the start year.",
        );
        return;
      }
      const linked = updateLinks(data.allocations, data.entries);
      if (!linked) {
        setError("There is not enough allocation for these linked entries.");
        return;
      }
      const next = { ...data, allocations: linked };
      setData(next);
      setSaved(clone(next));
      localStorage.setItem(storageKey, JSON.stringify(next));
    } else {
      setSaved(clone(data));
      localStorage.setItem(storageKey, JSON.stringify(data));
    }
    setError("");
    setNotice("Experience saved on this device.");
  };
  const discard = () => {
    setData(clone(saved));
    setEdited(new Set());
    setError("");
    setNotice("Changes discarded.");
  };
  const switchSection = (next: "reported" | "self") => {
    setSection(next);
    setError("");
    setNotice("");
  };
  const addFiles = (list: FileList | File[]) => {
    const incoming = Array.from(list);
    const supported = incoming.filter((f) =>
      /\.(pdf|docx|pptx|txt)$/i.test(f.name),
    );
    if (
      supported.length !== incoming.length ||
      files.length + supported.length > 5
    ) {
      setError("Choose up to five PDF, DOCX, PPTX, or TXT files.");
      return;
    }
    setFiles((old) => [...old, ...supported]);
    setError("");
  };
  const updateEntry = (id: string, key: keyof Entry, value: string) =>
    setData((d) => ({
      ...d,
      entries: d.entries.map((e) => (e.id === id ? { ...e, [key]: value } : e)),
    }));
  const addEntry = (name = "") =>
    setData((d) => ({
      ...d,
      entries: [
        ...d.entries,
        {
          id: crypto.randomUUID(),
          name,
          years: name ? "1" : "",
          category: "Topics",
          start: "",
          end: "",
        },
      ],
    }));
  return (
    <div className="kf-page">
      <div className="kf-title">
        <h1>Manage your Kearney experience</h1>
        <p>
          Help colleagues discover your expertise by keeping your profile
          accurate.
        </p>
      </div>
      <div className="kf-tabs" role="tablist" aria-label="Experience type">
        <button
          role="tab"
          aria-selected={section === "reported"}
          className={section === "reported" ? "active" : ""}
          onClick={() => switchSection("reported")}
        >
          Kearney-reported
        </button>
        <button
          role="tab"
          aria-selected={section === "self"}
          className={section === "self" ? "active" : ""}
          onClick={() => switchSection("self")}
        >
          Self-reported
        </button>
      </div>
      <div className="kf-pane" key={section}>
        {section === "reported" ? (
          <>
            <h2 className="kf-icon-heading">
              <BriefcaseBusiness size={20} aria-hidden="true" />
              Kearney-reported experience
            </h2>
            <p className="kf-intro">
              Fine-tune your experience allocation. Update the target
              percentages, then rebalance the other items.
            </p>
            <div className="kf-categories">
              <div
                className="kf-segments"
                role="group"
                aria-label="Experience categories"
              >
                {categories.map((c) => (
                  <button
                    key={c}
                    className={category === c ? "active" : ""}
                    onClick={() => {
                      setCategory(c);
                      setQuery("");
                      setEdited(
                        new Set(
                          data.allocations[c]
                            .filter((r) => r.target !== r.applied)
                            .map((r) => r.name),
                        ),
                      );
                      setError("");
                      setNotice("");
                    }}
                  >
                    {c} <strong>{sum(data.allocations[c], "target")}%</strong>
                  </button>
                ))}
              </div>
              <div className="kf-total">
                Applied total:{" "}
                <strong>{sum(rows, "applied").toFixed(1)}%</strong>
              </div>
            </div>
            <div className="kf-section-head">
              <div>
                <h3>{category} allocation</h3>
                <p>
                  {rows.length} experience items · {pending} pending target{" "}
                  {pending === 1 ? "change" : "changes"}
                </p>
              </div>
              <input
                aria-label="Search experience"
                className="kf-search"
                placeholder="Search experience"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="kf-table-wrap">
              <table className="kf-table">
                <thead>
                  <tr>
                    <th>Experience item</th>
                    <th>Applied %</th>
                    <th>Target %</th>
                    <th>Evidence</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(
                    (row, index) =>
                      row.name.toLowerCase().includes(query.toLowerCase()) && (
                        <tr key={row.name}>
                          <td>
                            <strong>{row.name}</strong>
                            {row.selfYears && (
                              <em>
                                {row.selfYears} self-reported{" "}
                                {row.selfYears === 1 ? "year" : "years"}
                              </em>
                            )}
                          </td>
                          <td>
                            <strong>{row.applied}%</strong>
                          </td>
                          <td>
                            <label className="kf-percent">
                              <input
                                aria-label={`Target percentage for ${row.name}`}
                                type="number"
                                min="0"
                                max="100"
                                step="0.5"
                                value={
                                  Number.isNaN(row.target) ? "" : row.target
                                }
                                onChange={(e) =>
                                  changeTarget(index, e.target.value)
                                }
                              />
                              <strong>%</strong>
                            </label>
                          </td>
                          <td>
                            <button
                              className="kf-button primary"
                              onClick={() => setSource(row.name)}
                            >
                              View sources
                            </button>
                          </td>
                        </tr>
                      ),
                  )}
                </tbody>
              </table>
              {!rows.some((row) =>
                row.name.toLowerCase().includes(query.toLowerCase()),
              ) && <p className="kf-empty">No matching experience items.</p>}
            </div>
            <p className="kf-caption">
              Target edits are pending until you select “Rebalance remaining
              items.” Applied allocations continue to total 100%.
            </p>
            <div className="kf-info">
              <AlertCircle />
              <div>
                <strong>Allocation rules</strong>
                <p>
                  Each category remains at 100%. Use increments of 0.5%.
                  Experience linked to self-reported work must remain above 0%
                  until that entry is removed.
                </p>
              </div>
            </div>
          </>
        ) : (
          <>
            <h2 className="kf-icon-heading">
              <UserRound size={20} aria-hidden="true" />
              Manage your experience
            </h2>
            <p className="kf-intro">
              Help colleagues discover your expertise by keeping your profile
              accurate.
            </p>
            <div className="kf-upload">
              <h3>Import experience from files (optional)</h3>
              <p>
                Upload up to five files and review suggested experience before
                adding it.
              </p>
              <div className="kf-upload-layout">
                <div
                  className="kf-drop"
                  onDragOver={(e: DragEvent) => e.preventDefault()}
                  onDrop={(e: DragEvent) => {
                    e.preventDefault();
                    addFiles(e.dataTransfer.files);
                  }}
                >
                  <FileUp size={28} />
                  <div>
                    <strong>Choose files or drag them here</strong>
                    <span>PDF, DOCX, PPTX, TXT · max. 5 files</span>
                  </div>
                  <input
                    ref={picker}
                    type="file"
                    multiple
                    accept=".pdf,.docx,.pptx,.txt"
                    hidden
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      if (e.target.files) addFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                  <button
                    className="kf-button outline"
                    onClick={() => picker.current?.click()}
                  >
                    Choose
                  </button>
                </div>
                <div className="kf-upload-review">
                  <span>{files.length}/5 selected · Extraction simulated</span>
                  <button
                    className="kf-button outline"
                    disabled={!files.length}
                    onClick={() => setReview(true)}
                  >
                    Review suggested experience
                  </button>
                </div>
              </div>
              {files.length > 0 && (
                <ul className="kf-files">
                  {files.map((f, i) => (
                    <li key={`${f.name}-${i}`}>
                      {f.name}
                      <button
                        aria-label={`Remove ${f.name}`}
                        onClick={() =>
                          setFiles(files.filter((_, j) => j !== i))
                        }
                      >
                        <X size={15} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="kf-section-head self-head">
              <div>
                <h3 className="kf-icon-heading">
                  <ListChecks size={18} aria-hidden="true" />
                  Your experience entries
                </h3>
                <p>
                  Dates are optional. Experience item, years and category are
                  required.
                </p>
              </div>
              <button className="kf-button outline" onClick={() => addEntry()}>
                + Add experience
              </button>
            </div>
            <div className="kf-table-wrap">
              <table className="kf-table self-table">
                <thead>
                  <tr>
                    <th>Experience item</th>
                    <th>Equivalent years</th>
                    <th>Category</th>
                    <th>Start year</th>
                    <th>End year</th>
                    <th>
                      <span className="sr-only">Remove entry</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.entries.map((entry, i) => (
                    <tr key={entry.id}>
                      <td>
                        <input
                          aria-label={`Experience item ${i + 1}`}
                          value={entry.name}
                          onChange={(e) =>
                            updateEntry(entry.id, "name", e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Equivalent years ${i + 1}`}
                          type="number"
                          min="0"
                          step="0.125"
                          value={entry.years}
                          onChange={(e) =>
                            updateEntry(entry.id, "years", e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <select
                          aria-label={`Category ${i + 1}`}
                          value={entry.category}
                          onChange={(e) =>
                            updateEntry(entry.id, "category", e.target.value)
                          }
                        >
                          <option value="Topics">Topic</option>
                          <option value="Industries">Industry</option>
                          <option value="Services">Service</option>
                        </select>
                      </td>
                      <td>
                        <input
                          aria-label={`Start year ${i + 1}`}
                          inputMode="numeric"
                          placeholder="Optional"
                          value={entry.start}
                          onChange={(e) =>
                            updateEntry(entry.id, "start", e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`End year ${i + 1}`}
                          inputMode="numeric"
                          placeholder="Optional"
                          value={entry.end}
                          onChange={(e) =>
                            updateEntry(entry.id, "end", e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <button
                          className="kf-button primary"
                          onClick={() =>
                            setData((d) => ({
                              ...d,
                              entries: d.entries.filter(
                                (e) => e.id !== entry.id,
                              ),
                            }))
                          }
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {data.entries.length === 0 && (
                <p className="kf-empty">
                  No experience entries yet. Add one to get started.
                </p>
              )}
            </div>
            <div className="kf-info">
              <AlertCircle />
              <div>
                <strong>Linked experience</strong>
                <p>
                  Adding or removing self-reported experience affects the
                  minimum allocation of matching footprint items. New items will
                  receive a minimum of 0.5% when saved, with other items
                  rebalanced to retain 100%.
                </p>
              </div>
            </div>
          </>
        )}
        {error && (
          <div className="kf-feedback error" role="alert">
            {error}
          </div>
        )}
        {notice && (
          <div className="kf-feedback success" role="status">
            {notice}
          </div>
        )}
        <div className="kf-save">
          <h3>
            {dirty ? "Unsaved changes." : "Your experience is up to date."}
          </h3>
          <p>
            {dirty
              ? "Save your updated experience"
              : "Your changes are saved on this device."}
          </p>
          <div className="kf-actions">
            <button
              className="kf-button outline"
              onClick={discard}
              disabled={!dirty}
            >
              Discard edits
            </button>
            {section === "reported" && (
              <>
                <button className="kf-button outline" onClick={restore}>
                  Restore calculated
                </button>
                <button
                  className="kf-button neutral"
                  onClick={rebalance}
                  disabled={!pending}
                >
                  Rebalance remaining items
                </button>
              </>
            )}
            <button
              className="kf-button primary"
              onClick={save}
              disabled={!dirty}
            >
              Save experience
            </button>
          </div>
        </div>
        <p className="kf-caption footer-note">
          Interactive UX prototype. Changes are saved only on this device;
          backend persistence and document extraction are not connected.
        </p>
      </div>
      {source && (
        <div className="kf-modal-backdrop" onClick={() => setSource(null)}>
          <div
            className="kf-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="source-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="kf-close"
              aria-label="Close"
              onClick={() => setSource(null)}
            >
              <X />
            </button>
            <h2 id="source-title">Experience sources</h2>
            <p>
              <strong>{source}</strong>
            </p>
            <p>
              Sample source information for this prototype. Source systems and
              documents are not connected.
            </p>
            <button
              className="kf-button primary"
              onClick={() => setSource(null)}
            >
              Done
            </button>
          </div>
        </div>
      )}
      {review && (
        <div className="kf-modal-backdrop" onClick={() => setReview(false)}>
          <div
            className="kf-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="kf-close"
              aria-label="Close"
              onClick={() => setReview(false)}
            >
              <X />
            </button>
            <h2 id="review-title">Review suggested experience</h2>
            <p>
              Document extraction is simulated. This is an example suggestion
              and is not taken from your files.
            </p>
            <div className="kf-suggestion">
              <div>
                <strong>Commercial strategy</strong>
                <p>Topic · 1 equivalent year</p>
              </div>
              <button
                className="kf-button outline"
                onClick={() => {
                  addEntry("Commercial strategy");
                  setReview(false);
                  setNotice(
                    "Sample suggestion added. Review and save your experience.",
                  );
                }}
              >
                Add to experience
              </button>
            </div>
            <button
              className="kf-button primary"
              onClick={() => setReview(false)}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
