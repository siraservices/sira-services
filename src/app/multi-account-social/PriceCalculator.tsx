"use client";

import { useState } from "react";
import { MIN_SEATS, PLATFORMS, VOLUME_FROM, monthlyPrice } from "./form-logic";

export function PriceCalculator() {
  const [accounts, setAccounts] = useState(5);
  const [platforms, setPlatforms] = useState(2);
  const { seats, per, total, minApplied } = monthlyPrice(accounts, platforms);

  return (
    <div className="rounded-4xl border border-divider bg-surface p-8 shadow-card">
      <p className="font-display text-sm font-semibold text-muted">Price your plan</p>
      <label htmlFor="mas-accounts" className="mt-6 flex items-center justify-between text-sm font-semibold text-ink">
        Accounts (locations, product lines or audiences)
        <span className="font-mono text-primary-dark">{accounts}</span>
      </label>
      <input
        id="mas-accounts"
        type="range"
        min={1}
        max={25}
        value={accounts}
        onChange={(e) => setAccounts(Number(e.target.value))}
        className="mt-2 w-full accent-primary"
      />
      <label htmlFor="mas-platforms" className="mt-5 flex items-center justify-between text-sm font-semibold text-ink">
        Platforms per account
        <span className="font-mono text-primary-dark">{platforms}</span>
      </label>
      <input
        id="mas-platforms"
        type="range"
        min={1}
        max={PLATFORMS.length}
        value={platforms}
        onChange={(e) => setPlatforms(Number(e.target.value))}
        className="mt-2 w-full accent-primary"
      />
      <p className="mt-2 text-xs text-muted">{PLATFORMS.slice(0, platforms).join(", ")}</p>
      <p className="mt-7 font-display text-5xl font-bold tracking-tighter text-ink">
        ${total.toLocaleString("en-US")}
        <span className="ml-1 text-lg font-semibold tracking-normal text-muted">a month</span>
      </p>
      <p className="mt-2 text-sm text-muted">
        {seats} account-platforms at ${per} each.
        {per < 250 ? " Volume price applied." : ` $200 each from ${VOLUME_FROM} account-platforms.`}
        {minApplied ? ` Plans start at ${MIN_SEATS} account-platforms.` : ""}
      </p>
    </div>
  );
}
