/** The Engineering Brain page offers the free sample only: no pilot and no monthly price. */
import React from "react";
import { render, screen } from "@testing-library/react";
import ServiceDetailPage from "@/app/services/[slug]/page";
import { getService } from "@/lib/services";

describe("Engineering Brain offer page", () => {
  it("shows the free sample and no paid price", () => {
    expect(getService("engineering-brain")).toBeDefined();
    const { container } = render(<ServiceDetailPage params={{ slug: "engineering-brain" }} />);
    const text = container.innerHTML;
    expect(screen.getAllByText("The sample is free").length).toBeGreaterThan(0);
    expect(text).not.toMatch(/\$\s?\d/);
    expect(text).not.toMatch(/pilot/i);
  });

  it("leads with an email to send a catalog, then the call", () => {
    render(<ServiceDetailPage params={{ slug: "engineering-brain" }} />);
    const send = screen.getAllByRole("link", { name: /send a catalog/i });
    expect(send).toHaveLength(2);
    send.forEach((link) =>
      expect(link.getAttribute("href")).toMatch(/^mailto:julio@sira\.services\?subject=/),
    );
    expect(screen.getAllByRole("link", { name: /book a free call/i })).toHaveLength(2);
  });

  it("leaves the buttons on other offers unchanged", () => {
    render(<ServiceDetailPage params={{ slug: "ai-audit" }} />);
    expect(screen.queryByRole("link", { name: /send a catalog/i })).toBeNull();
    expect(screen.getAllByRole("link", { name: /send a message/i })).toHaveLength(2);
  });
});
