import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import Home from "./page";

describe("Home page", () => {
  it("leads with the headline and both calls to action", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Your business deserves more than just a website.");
    expect(screen.getByText("It deserves a digital solution built around you.")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Start a Project/ })[0]).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: "Explore Services" })).toHaveAttribute("href", "/services");
  });

  it("links to every service page", () => {
    render(<Home />);
    for (const s of services) {
      expect(screen.getByRole("link", { name: new RegExp(s.title) })).toHaveAttribute("href", `/services/${s.slug}`);
    }
  });

  it("labels featured work honestly and opens live sites in a new tab", () => {
    render(<Home />);
    const featured = projects.filter((p) => p.featured);
    expect(featured.length).toBeGreaterThan(0);
    const section = screen.getByRole("heading", { name: "Built from scratch, live and in use" }).closest("section")!;
    expect(within(section).getByText("Our own product")).toBeInTheDocument();
    const live = within(section).getByRole("link", { name: /Visit the live site/ });
    expect(live).toHaveAttribute("target", "_blank");
    expect(live).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("has no testimonials section while there are no real testimonials", () => {
    render(<Home />);
    expect(screen.queryByRole("heading", { name: "What our clients say" })).not.toBeInTheDocument();
  });
});
