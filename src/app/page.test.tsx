import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("shows the main heading and a Start a Project link", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Your business deserves more than just a website.");
    expect(screen.getByRole("link", { name: /Start a Project/ })).toHaveAttribute("href", "/contact");
  });
});
