import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectUrlCard } from "@/components/cards/project-url-card";
import { ExpertRequestCard } from "@/components/cards/expert-request-card";
import { ExpertProfileCard } from "@/components/cards/expert-profile-card";
import { ExperiencePrototype } from "@/components/experience/experience-prototype";
import ChatPage from "@/app/chat/page";

beforeEach(() => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, String(value));
    },
    removeItem: (key: string) => {
      values.delete(key);
    },
    clear: () => values.clear(),
    key: (index: number) => [...values.keys()][index] ?? null,
    get length() {
      return values.size;
    },
  };
  Object.defineProperty(globalThis, "localStorage", {
    value: storage,
    configurable: true,
  });
});
afterEach(() => {
  cleanup();
});

it("shows a sample chat response and keeps both card previews available", async () => {
  const user = userEvent.setup();
  render(<ChatPage />);
  await user.type(screen.getByLabelText("Ask Expert Finder"), "pricing{enter}");
  expect(screen.getByText("pricing")).toBeTruthy();
  expect(screen.getByRole("status").textContent).toMatch(/Preparing sample results/);
  expect(await screen.findByText(/these are not matched to your question/, {}, { timeout: 4000 })).toBeTruthy();
  expect(screen.getByText("Sarah Johnson")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Cards", exact: true }));
  expect(screen.getByRole("button", { name: "Cards", exact: true }).getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByText("Ahmed Hassan")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Request sample resume for Sarah Johnson" }));
  expect(screen.getByRole("status").textContent).toMatch(/preview only/);
  await user.click(screen.getByRole("button", { name: "Project URLs" }));
  expect(screen.getByText("Share your project folders")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Expertise cards" }));
  expect(screen.getByText("Can you help with this request?")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Chat", exact: true }));
  await user.click(screen.getByRole("button", { name: "Start new chat" }));
  expect(screen.getByText("Who are you looking for?")).toBeTruthy();
});

describe("project URL collection", () => {
  it("validates, corrects and confirms a root URL without sending it", async () => {
    const user = userEvent.setup();
    render(<ProjectUrlCard />);
    await user.click(screen.getByRole("button", { name: "Submit URLs" }));
    expect(screen.getByRole("alert").textContent).toMatch(/valid HTTPS URL/);
    await user.type(
      screen.getByLabelText("Root folder URL"),
      "https://example.com/project",
    );
    await user.click(screen.getByRole("button", { name: "Submit URLs" }));
    expect(screen.getByRole("status").textContent).toMatch(
      /does not send, save, or access/,
    );
    expect(screen.getByRole("status").textContent).toMatch(
      /does not check permissions/,
    );
    await user.click(screen.getByRole("button", { name: "Start again" }));
    expect(
      (screen.getByLabelText("Root folder URL") as HTMLInputElement).value,
    ).toBe("");
  });
  it("handles permitted folders, duplicates and removal", async () => {
    const user = userEvent.setup();
    render(<ProjectUrlCard />);
    await user.click(
      screen.getByLabelText("Some subfolders contain cleanroom data"),
    );
    await user.type(
      screen.getByLabelText("Permitted folder URL 1"),
      "https://example.com/a",
    );
    await user.click(
      screen.getByRole("button", { name: "Add another permitted folder" }),
    );
    await user.type(
      screen.getByLabelText("Permitted folder URL 2"),
      "https://example.com/a",
    );
    await user.click(screen.getByRole("button", { name: "Submit URLs" }));
    expect(screen.getByRole("alert").textContent).toMatch(/must be different/);
    await user.clear(screen.getByLabelText("Permitted folder URL 2"));
    await user.type(
      screen.getByLabelText("Permitted folder URL 2"),
      "https://example.com/b",
    );
    await user.click(
      screen.getByRole("button", { name: "Remove permitted folder URL 2" }),
    );
    expect(screen.queryByLabelText("Permitted folder URL 2")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Submit URLs" }));
    expect(screen.getByRole("status").textContent).toMatch(
      /permitted folder URLs/,
    );
  });
});

describe("expertise card concepts", () => {
  it("requires a response and accepts an optional comment", async () => {
    const user = userEvent.setup();
    render(<ExpertRequestCard />);
    expect(screen.getAllByRole("radio")).toHaveLength(4);
    expect(screen.getByLabelText("I have expertise in this area, but with apologies, I am currently too busy")).toBeTruthy();
    expect(screen.getByLabelText("I don't have expertise in this area, but know someone who can help - see comment below")).toBeTruthy();
    expect(screen.getByLabelText("I don't have expertise in this area")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Submit response" }));
    expect(screen.getByRole("alert").textContent).toMatch(/Select a response/);
    await user.click(screen.getByLabelText("Yes, I can help!"));
    await user.type(
      screen.getByLabelText(/Add a comment/),
      "Available next week",
    );
    await user.click(screen.getByRole("button", { name: "Submit response" }));
    expect(screen.getByRole("status").textContent).toMatch(
      /does not send a message/,
    );
  });
  it("opens and closes the fictional profile details", async () => {
    const user = userEvent.setup();
    render(<ExpertProfileCard />);
    const button = screen.getByRole("button", { name: "View example details" });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    await user.click(button);
    expect(screen.getByText("Illustrative profile details")).toBeTruthy();
    expect(button.getAttribute("aria-expanded")).toBe("true");
    await user.click(
      screen.getByRole("button", { name: "Hide example details" }),
    );
    expect(screen.queryByText("Illustrative profile details")).toBeNull();
  });
});

describe("experience management", () => {
  it("provides focusable, named scroll regions for both experience tables", async () => {
    const user = userEvent.setup();
    render(<ExperiencePrototype />);
    const allocation = screen.getByRole("region", { name: "Experience allocation table" });
    expect(allocation.getAttribute("tabindex")).toBe("0");
    expect(allocation.getAttribute("aria-describedby")).toBe("allocation-scroll-hint");
    await user.click(screen.getByRole("button", { name: "Self-reported" }));
    const entries = screen.getByRole("region", { name: "Self-reported experience table" });
    expect(entries.getAttribute("tabindex")).toBe("0");
    expect(entries.getAttribute("aria-describedby")).toBe("entries-scroll-hint");
  });
  it("requires rebalancing, saves the allocation and reloads it from local storage", async () => {
    const user = userEvent.setup();
    const view = render(<ExperiencePrototype />);
    const target = screen.getByLabelText(
      "Target percentage for Pilot and test-and-learn",
    );
    await user.clear(target);
    await user.type(target, "40");
    await user.click(screen.getByRole("button", { name: "Save experience" }));
    expect(screen.getByRole("alert").textContent).toMatch(/Rebalance pending/);
    await user.click(
      screen.getByRole("button", { name: "Rebalance remaining items" }),
    );
    expect(screen.getByRole("status").textContent).toMatch(
      /rebalanced to 100%/,
    );
    await user.click(screen.getByRole("button", { name: "Save experience" }));
    expect(screen.getByRole("status").textContent).toMatch(
      /saved on this device/,
    );
    view.unmount();
    render(<ExperiencePrototype />);
    expect(
      (
        screen.getByLabelText(
          "Target percentage for Pilot and test-and-learn",
        ) as HTMLInputElement
      ).value,
    ).toBe("40");
  });
  it("rejects invalid increments and lets the user discard changes", async () => {
    const user = userEvent.setup();
    render(<ExperiencePrototype />);
    const target = screen.getByLabelText("Target percentage for Execution");
    await user.clear(target);
    await user.type(target, "12.3");
    await user.click(
      screen.getByRole("button", { name: "Rebalance remaining items" }),
    );
    expect(screen.getByRole("alert").textContent).toMatch(/increments of 0.5%/);
    await user.click(screen.getByRole("button", { name: "Discard edits" }));
    expect((target as HTMLInputElement).value).toBe("25");
  });
  it("validates required self-reported fields and date order", async () => {
    const user = userEvent.setup();
    render(<ExperiencePrototype />);
    await user.click(screen.getByRole("button", { name: "Self-reported" }));
    await user.click(screen.getByRole("button", { name: "+ Add experience" }));
    await user.click(screen.getByRole("button", { name: "Save experience" }));
    expect(screen.getByRole("alert").textContent).toMatch(/experience item/);
    const rows = screen.getAllByRole("row");
    const last = rows[rows.length - 1];
    await user.type(
      within(last).getByLabelText(/Experience item/),
      "Sample field",
    );
    await user.type(within(last).getByLabelText(/Equivalent years/), "1");
    await user.type(within(last).getByLabelText(/Start year/), "2024");
    await user.type(within(last).getByLabelText(/End year/), "2023");
    await user.click(screen.getByRole("button", { name: "Save experience" }));
    expect(screen.getByRole("alert").textContent).toMatch(
      /end year no earlier/,
    );
    await user.clear(within(last).getByLabelText(/End year/));
    await user.type(within(last).getByLabelText(/End year/), "2025");
    await user.click(screen.getByRole("button", { name: "Save experience" }));
    expect(screen.getByRole("status").textContent).toMatch(
      /saved on this device/,
    );
    await user.click(screen.getByRole("button", { name: "Kearney-reported" }));
    expect(screen.getByText("Sample field")).toBeTruthy();
  });
});

it("shows an empty search state and opens the sample evidence dialog", async () => {
  const user = userEvent.setup();
  Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.setAttribute("open", "");
    },
  });
  Object.defineProperty(HTMLDialogElement.prototype, "close", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.removeAttribute("open");
    },
  });
  render(<ExperiencePrototype />);
  await user.type(screen.getByLabelText("Search experience"), "no-such-item");
  expect(screen.getByText("No matching experience items.")).toBeTruthy();
  await user.clear(screen.getByLabelText("Search experience"));
  await user.click(screen.getAllByRole("button", { name: "View sources" })[0]);
  const dialog = screen.getByRole("dialog", { name: "Experience sources" });
  expect(
    within(dialog).getByText(/Source systems and documents are not connected/),
  ).toBeTruthy();
  await user.click(within(dialog).getByRole("button", { name: "Done" }));
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("accepts only supported files, offers a clearly simulated suggestion and allows removal", async () => {
  const user = userEvent.setup({ applyAccept: false });
  Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.setAttribute("open", "");
    },
  });
  Object.defineProperty(HTMLDialogElement.prototype, "close", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.removeAttribute("open");
    },
  });
  const view = render(<ExperiencePrototype />);
  await user.click(screen.getByRole("button", { name: "Self-reported" }));
  const fileInput = view.container.querySelector(
    'input[type="file"]',
  ) as HTMLInputElement;
  await user.upload(
    fileInput,
    new File(["example"], "unsupported.exe", {
      type: "application/octet-stream",
    }),
  );
  expect(screen.getByRole("alert").textContent).toMatch(/Choose up to five/);
  await user.upload(
    fileInput,
    new File(["example"], "sample.txt", { type: "text/plain" }),
  );
  expect(screen.getByText("sample.txt")).toBeTruthy();
  await user.click(
    screen.getByRole("button", { name: "Review suggested experience" }),
  );
  const dialog = screen.getByRole("dialog", {
    name: "Review suggested experience",
  });
  expect(within(dialog).getByText(/not taken from your files/)).toBeTruthy();
  await user.click(
    within(dialog).getByRole("button", { name: "Add to experience" }),
  );
  expect(screen.getByDisplayValue("Commercial strategy")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Remove sample.txt" }));
  expect(screen.queryByText("sample.txt")).toBeNull();
});

it("removes an experience entry and discards the draft", async () => {
  const user = userEvent.setup();
  render(<ExperiencePrototype />);
  await user.click(screen.getByRole("button", { name: "Self-reported" }));
  const row = screen.getByDisplayValue("Segmentation").closest("tr");
  expect(row).toBeTruthy();
  await user.click(
    within(row as HTMLElement).getByRole("button", {
      name: "Remove Segmentation",
    }),
  );
  expect(screen.queryByDisplayValue("Segmentation")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Discard edits" }));
  expect(screen.getByDisplayValue("Segmentation")).toBeTruthy();
});

it("restores the calculated allocation after a saved edit", async () => {
  const user = userEvent.setup();
  render(<ExperiencePrototype />);
  const target = screen.getByLabelText("Target percentage for Execution");
  await user.clear(target);
  await user.type(target, "40");
  await user.click(
    screen.getByRole("button", { name: "Rebalance remaining items" }),
  );
  await user.click(screen.getByRole("button", { name: "Save experience" }));
  await user.click(screen.getByRole("button", { name: "Restore calculated" }));
  expect(
    (
      screen.getByLabelText(
        "Target percentage for Execution",
      ) as HTMLInputElement
    ).value,
  ).toBe("25");
  expect(screen.getByRole("status").textContent).toMatch(
    /Calculated allocation restored/,
  );
  await user.click(screen.getByRole("button", { name: "Discard edits" }));
  expect(
    (
      screen.getByLabelText(
        "Target percentage for Execution",
      ) as HTMLInputElement
    ).value,
  ).toBe("40");
});

it("rejects zero or negative equivalent years before saving", async () => {
  const user = userEvent.setup();
  render(<ExperiencePrototype />);
  await user.click(screen.getByRole("button", { name: "Self-reported" }));
  const years = screen.getByLabelText("Equivalent years 1");
  await user.clear(years);
  await user.type(years, "0");
  await user.click(screen.getByRole("button", { name: "Save experience" }));
  expect(screen.getByRole("alert").textContent).toMatch(
    /positive number of years/,
  );
});
