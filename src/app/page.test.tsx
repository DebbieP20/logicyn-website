import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import Home from "./page";

describe("Home page", () => {
  it("leads with the headline and both calls to action", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("A Smarter Way to Grow Your Business.");
    expect(screen.getByText("Custom websites and technology solutions designed to make a difference.")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Start a Project/ })[0]).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: "Explore Services" })).toHaveAttribute("href", "/services");
  });

  it("links to every service page", () => {
    render(<Home />);
    for (const s of services) {
      expect(screen.getByRole("link", { name: new RegExp(s.shortTitle) })).toHaveAttribute("href", `/services/${s.slug}`);
    }
  });

  it("hides Featured work while there are no projects to show", () => {
    render(<Home />);
    expect(projects.filter((p) => p.featured)).toHaveLength(0);
    expect(screen.queryByText("Featured work")).not.toBeInTheDocument();
  });

  it("has no testimonials section while there are no real testimonials", () => {
    render(<Home />);
    expect(screen.queryByRole("heading", { name: "What our clients say" })).not.toBeInTheDocument();
  });
});
