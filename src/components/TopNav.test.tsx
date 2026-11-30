import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

const tab = (name: RegExp) => screen.getByRole("tab", { name });

describe("top navigation", () => {
  it("shows Home by default", () => {
    render(<App />);
    expect(tab(/home/i)).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveAttribute("id", "panel-home");
  });

  it("switches section on click without a page load and updates the hash", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(tab(/about/i));

    expect(await screen.findByRole("heading", { name: /about me/i })).toBeInTheDocument();
    expect(tab(/about/i)).toHaveAttribute("aria-selected", "true");
    expect(tab(/home/i)).toHaveAttribute("aria-selected", "false");
    expect(window.location.hash).toBe("#about");
  });

  it("keeps only the active tab in the Tab order", () => {
    render(<App />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs.filter((t) => t.tabIndex === 0)).toHaveLength(1);
  });

  it("moves between tabs with arrow, Home and End keys", async () => {
    const user = userEvent.setup();
    render(<App />);

    tab(/home/i).focus();
    await user.keyboard("{ArrowRight}");
    expect(tab(/about/i)).toHaveFocus();
    expect(tab(/about/i)).toHaveAttribute("aria-selected", "true");

    await user.keyboard("{End}");
    expect(tab(/contact/i)).toHaveFocus();

    await user.keyboard("{ArrowRight}"); // wraps around
    expect(tab(/home/i)).toHaveFocus();

    await user.keyboard("{ArrowLeft}");
    expect(tab(/contact/i)).toHaveFocus();
  });

  it("opens the section named in the URL hash", () => {
    window.history.replaceState(null, "", "/#skills");
    render(<App />);
    expect(tab(/skills/i)).toHaveAttribute("aria-selected", "true");
  });

  it("falls back to Home for an unknown hash", () => {
    window.history.replaceState(null, "", "/#not-a-section");
    render(<App />);
    expect(tab(/home/i)).toHaveAttribute("aria-selected", "true");
  });

  it("follows the browser Back button", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(tab(/projects/i));
    expect(window.location.hash).toBe("#projects");

    act(() => window.history.back());
    await waitFor(() => expect(tab(/home/i)).toHaveAttribute("aria-selected", "true"));
  });

  it("moves focus to the new heading when a content button switches section", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /view projects/i }));
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: /selected projects/i })).toHaveFocus(),
    );
  });
});
