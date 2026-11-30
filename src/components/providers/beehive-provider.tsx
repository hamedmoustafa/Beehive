"use client";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  experts,
  projects,
  resources,
  initial,
  type Item,
  type Submission,
} from "@/data/mock";

function useBeehiveState() {
  const router = useRouter();
  const [query, setQuery] = useState(""),
    [filter, setFilter] = useState("All"),
    [items, setItems] = useState<Item[]>(initial),
    [draft, setDraft] = useState<Item[]>(initial),
    [editing, setEditing] = useState(false),
    [newIndustry, setNewIndustry] = useState(""),
    [message, setMessage] = useState(""),
    [submissions, setSubmissions] = useState<Submission[]>([]),
    [form, setForm] = useState<Submission>({
      name: "",
      url: "",
      industry: "",
      capability: "",
    });
  useEffect(() => {
    try {
      const stored = localStorage.getItem("beehive-experience");
      const submitted = localStorage.getItem("beehive-projects");
      if (stored) {
        const data = JSON.parse(stored);
        setItems(data);
        setDraft(data);
      }
      if (submitted) setSubmissions(JSON.parse(submitted));
    } catch {}
  }, []);
  const total = draft.reduce((a, b) => a + (Number(b.percent) || 0), 0);
  const go = (p: string) => {
    setMessage("");
    router.push(`/${p}`);
    window.scrollTo(0, 0);
  };
  const search = (q: string) => {
    setQuery(q);
    setFilter("All");
    go("search");
  };
  const results = useMemo(() => {
    const stop = new Set([
      "who",
      "has",
      "have",
      "worked",
      "work",
      "working",
      "on",
      "in",
      "the",
      "a",
      "an",
      "for",
      "with",
      "and",
      "of",
      "is",
      "find",
      "me",
      "someone",
      "expert",
      "experts",
      "experience",
      "project",
      "projects",
    ]);
    const terms = query
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, " ")
      .split(/\s+/)
      .filter((t) => t && !stop.has(t));
    const match = (s: string) =>
      terms.every((t) => s.toLowerCase().includes(t));
    return {
      experts: experts.filter((e) =>
        match(
          [
            e.name,
            e.title,
            e.office,
            e.capability,
            ...e.industries,
            ...e.skills,
            ...e.projects,
            ...projects
              .filter((p) => e.projects.includes(p.name))
              .flatMap((p) => [p.place, p.tag, p.description]),
          ].join(" "),
        ),
      ),
      projects: projects.filter((p) =>
        match([p.name, p.place, p.tag, p.description, ...p.people].join(" ")),
      ),
      resources: resources.filter((r) =>
        match([r.name, r.type, r.description, r.tag].join(" ")),
      ),
    };
  }, [query]);
  const saveExperience = () => {
    if (
      draft.some(
        (i) =>
          !i.name.trim() ||
          i.percent < 0 ||
          i.percent > 100 ||
          !Number.isFinite(i.percent),
      ) ||
      total > 100
    ) {
      setMessage(
        "Enter a name and a percentage between 0 and 100 for each industry. The total cannot exceed 100%.",
      );
      return;
    }
    setItems(draft);
    localStorage.setItem("beehive-experience", JSON.stringify(draft));
    setEditing(false);
    setMessage("Your experience has been saved on this device.");
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    try {
      const url = new URL(form.url);
      if (!["http:", "https:"].includes(url.protocol)) throw Error();
    } catch {
      setMessage("Enter a valid URL starting with https:// or http://.");
      return;
    }
    const next = [form, ...submissions];
    setSubmissions(next);
    localStorage.setItem("beehive-projects", JSON.stringify(next));
    setForm({ name: "", url: "", industry: "", capability: "" });
    setMessage("Project saved on this device. No content has been accessed.");
  };
  const removeSubmission = (index: number) => {
    const next = submissions.filter((_, i) => i !== index);
    setSubmissions(next);
    localStorage.setItem("beehive-projects", JSON.stringify(next));
  };
  return {
    go,
    search,
    query,
    setQuery,
    filter,
    setFilter,
    results,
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
    form,
    setForm,
    submit,
    submissions,
    removeSubmission,
  };
}
const Context = createContext<ReturnType<typeof useBeehiveState> | null>(null);
export function BeehiveProvider({ children }: { children: ReactNode }) {
  const state = useBeehiveState();
  return <Context.Provider value={state}>{children}</Context.Provider>;
}
export function useBeehive() {
  const state = useContext(Context);
  if (!state) throw new Error("useBeehive requires BeehiveProvider");
  return state;
}
