import { act, render, screen } from "@testing-library/react";
import App from "../App";

describe("boot intro", () => {
  beforeEach(() => sessionStorage.removeItem("alois:intro-seen"));

  it("shows the loader first and keeps the content unreachable", () => {
    render(<App />);
    expect(screen.getByRole("status")).toHaveTextContent(/loading portfolio/i);
    expect(screen.getByRole("tab", { name: /home/i }).closest("[inert]")).not.toBeNull();
  });

  it("reveals the content when a key is pressed, and only plays once per session", () => {
    const { unmount } = render(<App />);
    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /home/i }).closest("[inert]")).toBeNull();
    expect(sessionStorage.getItem("alois:intro-seen")).toBe("1");

    unmount();
    render(<App />);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
