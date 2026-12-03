import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("shows the logo and a main heading", () => {
    render(<Home />);
    expect(screen.getByRole("img", { name: "LOGICYN Digital Solutions" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
