export type Category = "Topics" | "Industries" | "Services";
export type Allocation = {
  name: string;
  applied: number;
  target: number;
  selfYears?: number;
};
export type Entry = {
  id: string;
  name: string;
  years: string;
  category: Category;
  start: string;
  end: string;
};
export type Data = {
  allocations: Record<Category, Allocation[]>;
  entries: Entry[];
};
export const defaults: Data = {
  allocations: {
    Topics: [
      {
        name: "Pilot and test-and-learn",
        applied: 25,
        target: 25,
        selfYears: 2,
      },
      { name: "Execution", applied: 25, target: 25 },
      { name: "Brand and channel activation", applied: 25, target: 25 },
      { name: "HEV experience", applied: 25, target: 25, selfYears: 0.25 },
    ],
    Industries: [
      { name: "Retail", applied: 40, target: 40 },
      { name: "Consumer goods", applied: 35, target: 35 },
      { name: "Private equity", applied: 25, target: 25 },
    ],
    Services: [
      { name: "Strategy", applied: 40, target: 40 },
      { name: "Transformation", applied: 35, target: 35 },
      { name: "Operations", applied: 25, target: 25 },
    ],
  },
  entries: [
    {
      id: "1",
      name: "Pilot and test-and-learn",
      years: "2",
      category: "Topics",
      start: "2022",
      end: "2024",
    },
    {
      id: "2",
      name: "Segmentation",
      years: "1",
      category: "Topics",
      start: "",
      end: "",
    },
    {
      id: "3",
      name: "HEV experience",
      years: "0.25",
      category: "Topics",
      start: "",
      end: "",
    },
    {
      id: "4",
      name: "Solar",
      years: "0.125",
      category: "Topics",
      start: "",
      end: "",
    },
  ],
};
export const categories: Category[] = ["Topics", "Industries", "Services"];
export const storageKey = "beehive-experience-v2";
export const clone = (data: Data): Data =>
  JSON.parse(JSON.stringify(data)) as Data;
const half = (n: number) => Math.round(n * 2) / 2;
export const sum = (rows: Allocation[], field: "target" | "applied") =>
  half(rows.reduce((n, row) => n + row[field], 0));
export function redistribute(
  rows: Allocation[],
  fixed: Set<string>,
): Allocation[] | null {
  const result = rows.map((r) => ({ ...r }));
  const fixedTotal = sum(
    result.filter((r) => fixed.has(r.name)),
    "target",
  );
  const free = result.filter((r) => !fixed.has(r.name));
  const remaining = 200 - Math.round(fixedTotal * 2);
  const minimum = (r: Allocation) => (r.selfYears ? 1 : 0);
  const minUnits = free.reduce((n, r) => n + minimum(r), 0);
  if (remaining < minUnits || (!free.length && remaining !== 0)) return null;
  if (!free.length) return result.map((r) => ({ ...r, applied: r.target }));
  const extra = remaining - minUnits;
  const weight = free.reduce(
    (n, r) => n + Math.max(0, r.applied * 2 - minimum(r)),
    0,
  );
  const units = free.map(
    (r) =>
      minimum(r) +
      (weight
        ? Math.floor((extra * Math.max(0, r.applied * 2 - minimum(r))) / weight)
        : Math.floor(extra / free.length)),
  );
  let left = remaining - units.reduce((a, b) => a + b, 0);
  for (let i = 0; left > 0; i++, left--) units[i % units.length]++;
  free.forEach((r, i) => {
    r.target = units[i] / 2;
    r.applied = r.target;
  });
  return result.map((r) => ({ ...r, applied: r.target }));
}
export function updateLinks(
  allocations: Data["allocations"],
  entries: Entry[],
): Data["allocations"] | null {
  const next = clone({ allocations, entries }).allocations;
  for (const category of categories) {
    let rows = next[category];
    const entriesInCategory = entries.filter((e) => e.category === category);
    rows = rows.map((row) => ({
      ...row,
      selfYears:
        entriesInCategory
          .filter((e) => e.name.trim().toLowerCase() === row.name.toLowerCase())
          .reduce((n, e) => n + Number(e.years), 0) || undefined,
    }));
    for (const entry of entriesInCategory) {
      if (
        !rows.some(
          (row) => row.name.toLowerCase() === entry.name.trim().toLowerCase(),
        )
      )
        rows.push({
          name: entry.name.trim(),
          applied: 0,
          target: 0.5,
          selfYears: Number(entry.years),
        });
    }
    const newItems = new Set(
      rows
        .filter((row) => row.applied === 0 && row.selfYears)
        .map((row) => row.name),
    );
    const rebalanced = redistribute(rows, newItems);
    if (!rebalanced) return null;
    next[category] = rebalanced;
  }
  return next;
}
