/**
 * The cookie banner, the footer "Cookie settings" control and the loader that
 * holds Google Analytics and the ChatGPT Ads pixel back until they are accepted.
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { ConsentScripts } from "@/components/consent/ConsentScripts";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { CONSENT_KEY, CONSENT_MAX_AGE_MS } from "@/lib/consent";

jest.mock("next/link", () => {
  return function MockLink({ children, href, ...props }: { children: React.ReactNode; href: string }) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  };
});

jest.mock("@next/third-parties/google", () => ({
  GoogleAnalytics: ({ gaId }: { gaId: string }) => <div data-testid="ga" data-ga-id={gaId} />,
}));

jest.mock("@/components/OpenAIPixel", () => ({
  OpenAIPixel: () => <div data-testid="ads-pixel" />,
}));

const reload = jest.fn();

function Site({ gaId = "G-TEST123" }: { gaId?: string }) {
  return (
    <>
      <CookieSettingsButton />
      <ConsentScripts gaId={gaId} />
      <CookieBanner reload={reload} />
    </>
  );
}

function storeChoice(choice: { analytics: boolean; ads: boolean }, ts = Date.now()) {
  window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ v: 1, ts, ...choice }));
}

function storedChoice() {
  const raw = window.localStorage.getItem(CONSENT_KEY);
  return raw ? (JSON.parse(raw) as { analytics: boolean; ads: boolean }) : null;
}

function setPrivacySignal(on: boolean) {
  Object.defineProperty(window.navigator, "globalPrivacyControl", { value: on, configurable: true });
}

const banner = () => screen.queryByRole("region", { name: "Cookie choices" });

beforeEach(() => {
  window.localStorage.clear();
  reload.mockClear();
  setPrivacySignal(false);
});

describe("first visit", () => {
  it("shows the banner and loads nothing optional", () => {
    render(<Site />);
    expect(banner()).toBeInTheDocument();
    expect(screen.queryByTestId("ga")).not.toBeInTheDocument();
    expect(screen.queryByTestId("ads-pixel")).not.toBeInTheDocument();
    expect(storedChoice()).toBeNull();
  });

  it("names what the cookies are for and links to the cookie section of the privacy policy", () => {
    render(<Site />);
    expect(banner()).toHaveTextContent("Google Analytics");
    expect(banner()).toHaveTextContent("ChatGPT");
    expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy#cookies");
  });

  it("gives Reject all and Accept all the same styling", () => {
    render(<Site />);
    const reject = screen.getByRole("button", { name: "Reject all" });
    const accept = screen.getByRole("button", { name: "Accept all" });
    expect(reject.className).toBe(accept.className);
  });

  it("loads both scripts and hides the banner on Accept all", async () => {
    render(<Site />);
    await userEvent.click(screen.getByRole("button", { name: "Accept all" }));
    expect(banner()).not.toBeInTheDocument();
    expect(screen.getByTestId("ga")).toHaveAttribute("data-ga-id", "G-TEST123");
    expect(screen.getByTestId("ads-pixel")).toBeInTheDocument();
    expect(storedChoice()).toMatchObject({ analytics: true, ads: true });
    expect(reload).not.toHaveBeenCalled();
  });

  it("loads nothing and hides the banner on Reject all", async () => {
    render(<Site />);
    await userEvent.click(screen.getByRole("button", { name: "Reject all" }));
    expect(banner()).not.toBeInTheDocument();
    expect(screen.queryByTestId("ga")).not.toBeInTheDocument();
    expect(screen.queryByTestId("ads-pixel")).not.toBeInTheDocument();
    expect(storedChoice()).toMatchObject({ analytics: false, ads: false });
    expect(reload).not.toHaveBeenCalled();
  });

  it("offers both categories unticked under Choose cookies and saves only what is ticked", async () => {
    render(<Site />);
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();

    const choose = screen.getByRole("button", { name: "Choose cookies" });
    expect(choose).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(choose);
    expect(choose).toHaveAttribute("aria-expanded", "true");

    const analytics = screen.getByRole("checkbox", { name: /Analytics/ });
    const ads = screen.getByRole("checkbox", { name: /Advertising/ });
    expect(analytics).not.toBeChecked();
    expect(ads).not.toBeChecked();

    await userEvent.click(analytics);
    await userEvent.click(screen.getByRole("button", { name: "Save choices" }));

    expect(banner()).not.toBeInTheDocument();
    expect(screen.getByTestId("ga")).toBeInTheDocument();
    expect(screen.queryByTestId("ads-pixel")).not.toBeInTheDocument();
    expect(storedChoice()).toMatchObject({ analytics: true, ads: false });
  });

  it("can still be answered when the browser refuses to store the choice", async () => {
    const setItem = jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("storage is blocked");
    });
    try {
      render(<Site />);
      await userEvent.click(screen.getByRole("button", { name: "Accept all" }));
      expect(banner()).not.toBeInTheDocument();
      expect(screen.getByTestId("ads-pixel")).toBeInTheDocument();

      // A later, working save replaces the page-only choice.
      setItem.mockRestore();
      await userEvent.click(screen.getByRole("button", { name: "Cookie settings" }));
      await userEvent.click(screen.getByRole("button", { name: "Reject all" }));
      expect(storedChoice()).toMatchObject({ analytics: false, ads: false });
      expect(screen.queryByTestId("ads-pixel")).not.toBeInTheDocument();
    } finally {
      setItem.mockRestore();
    }
  });

  it("never loads Google Analytics when no measurement ID is configured", async () => {
    render(<Site gaId="" />);
    await userEvent.click(screen.getByRole("button", { name: "Accept all" }));
    expect(screen.queryByTestId("ga")).not.toBeInTheDocument();
    expect(screen.getByTestId("ads-pixel")).toBeInTheDocument();
  });
});

describe("returning visitor", () => {
  it("does not ask again and loads what was accepted", () => {
    storeChoice({ analytics: true, ads: false });
    render(<Site />);
    expect(banner()).not.toBeInTheDocument();
    expect(screen.getByTestId("ga")).toBeInTheDocument();
    expect(screen.queryByTestId("ads-pixel")).not.toBeInTheDocument();
  });

  it("asks again after six months and loads nothing in the meantime", () => {
    storeChoice({ analytics: true, ads: true }, Date.now() - CONSENT_MAX_AGE_MS - 1000);
    render(<Site />);
    expect(banner()).toBeInTheDocument();
    expect(screen.queryByTestId("ga")).not.toBeInTheDocument();
    expect(screen.queryByTestId("ads-pixel")).not.toBeInTheDocument();
  });
});

describe("browser privacy signal", () => {
  it("counts as a rejection: no banner, nothing loaded", () => {
    setPrivacySignal(true);
    render(<Site />);
    expect(banner()).not.toBeInTheDocument();
    expect(screen.queryByTestId("ga")).not.toBeInTheDocument();
    expect(screen.queryByTestId("ads-pixel")).not.toBeInTheDocument();
  });

  it("still lets the visitor opt in through Cookie settings", async () => {
    setPrivacySignal(true);
    render(<Site />);
    await userEvent.click(screen.getByRole("button", { name: "Cookie settings" }));
    await userEvent.click(screen.getByRole("button", { name: "Accept all" }));
    expect(screen.getByTestId("ga")).toBeInTheDocument();
    expect(screen.getByTestId("ads-pixel")).toBeInTheDocument();
  });
});

describe("Cookie settings", () => {
  it("reopens the banner with the current choices ticked", async () => {
    storeChoice({ analytics: true, ads: false });
    render(<Site />);
    expect(banner()).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Cookie settings" }));

    expect(banner()).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /Analytics/ })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: /Advertising/ })).not.toBeChecked();
  });

  it("moves keyboard focus into the banner when it reopens", async () => {
    storeChoice({ analytics: false, ads: false });
    render(<Site />);
    await userEvent.click(screen.getByRole("button", { name: "Cookie settings" }));
    expect(banner()).toHaveFocus();
  });

  it("reloads the page when something that was on is turned off", async () => {
    storeChoice({ analytics: true, ads: true });
    render(<Site />);
    await userEvent.click(screen.getByRole("button", { name: "Cookie settings" }));
    await userEvent.click(screen.getByRole("checkbox", { name: /Analytics/ }));
    await userEvent.click(screen.getByRole("button", { name: "Save choices" }));

    expect(storedChoice()).toMatchObject({ analytics: false, ads: true });
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("does not reload when the choices are saved unchanged or widened", async () => {
    storeChoice({ analytics: true, ads: false });
    render(<Site />);
    await userEvent.click(screen.getByRole("button", { name: "Cookie settings" }));
    await userEvent.click(screen.getByRole("checkbox", { name: /Advertising/ }));
    await userEvent.click(screen.getByRole("button", { name: "Save choices" }));

    expect(storedChoice()).toMatchObject({ analytics: true, ads: true });
    expect(screen.getByTestId("ads-pixel")).toBeInTheDocument();
    expect(reload).not.toHaveBeenCalled();
  });
});
