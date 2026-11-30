import { act, render, screen } from "@testing-library/react";
import App from "../App";

describe("boot intro", () => {
  beforeEach(() => sessionStorage.removeItem("alois:intro-seen"));

  it("shows the nav at once but keeps the content panel unreachable until the intro ends", () => {
    render(<App />);
    expect(screen.getByRole("status")).toHaveTextContent(/loading portfolio/i);
    expect(screen.getByRole("tab", { name: /home/i }).closest("[inert]")).toBeNull();
    expect(screen.getByRole("tabpanel").closest("[inert]")).not.toBeNull();
  });

  it("reveals the content when a key is pressed, and only plays once per session", () => {
    const { unmount } = render(<App />);
    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("tabpanel").closest("[inert]")).toBeNull();
    expect(sessionStorage.getItem("alois:intro-seen")).toBe("1");

    unmount();
    render(<App />);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
