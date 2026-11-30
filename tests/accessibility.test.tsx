import { afterEach, beforeEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { ProjectUrlCard } from "@/components/cards/project-url-card";
import { ExpertRequestCard } from "@/components/cards/expert-request-card";
import { ExpertProfileCard } from "@/components/cards/expert-profile-card";
import { ExperiencePrototype } from "@/components/experience/experience-prototype";

beforeEach(() => {
  const values = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, String(value)),
      removeItem: (key: string) => values.delete(key),
      clear: () => values.clear(),
      key: (index: number) => [...values.keys()][index] ?? null,
      get length() { return values.size; },
    },
  });
});
afterEach(cleanup);

async function checkAccessibility(container: HTMLElement) {
  // jsdom cannot assess visual contrast; that remains a browser review item.
  const results = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
    rules: { "color-contrast": { enabled: false } },
  });
  expect(results.violations.map(({ id, help, nodes }) => ({
    id, help, elements: nodes.map(({ target }) => target),
  }))).toEqual([]);
}

it("checks project collection in root, validation and permitted-folder states", async () => {
  const user = userEvent.setup();
  const { container } = render(<ProjectUrlCard />);
  await checkAccessibility(container);
  await user.click(screen.getByRole("button", { name: "Submit URLs" }));
  await checkAccessibility(container);
  await user.click(screen.getByLabelText("Some subfolders contain cleanroom data"));
  await checkAccessibility(container);
});

it("checks both expertise card concepts and the expanded profile", async () => {
  const user = userEvent.setup();
  const { container } = render(<><ExpertRequestCard /><ExpertProfileCard /></>);
  await checkAccessibility(container);
  await user.click(screen.getByRole("button", { name: "View example details" }));
  await checkAccessibility(container);
});

it("checks both experience views", async () => {
  const user = userEvent.setup();
  const { container } = render(<ExperiencePrototype />);
  await checkAccessibility(container);
  await user.click(screen.getByRole("button", { name: "Self-reported" }));
  await checkAccessibility(container);
});
