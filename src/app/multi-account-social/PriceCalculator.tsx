"use client";

import { useState } from "react";
import { MIN_SEATS, PLATFORMS, VOLUME_FROM, monthlyPrice } from "./form-logic";

export function PriceCalculator() {
  const [accounts, setAccounts] = useState(5);
  const [platforms, setPlatforms] = useState(2);
  const { seats, per, total, minApplied } = monthlyPrice(accounts, platforms);

  return (
    <div className="border-t border-divider pt-6">
      <p className="label label-sq text-ink">Price your plan</p>
      <label htmlFor="mas-accounts" className="mt-8 flex items-baseline justify-between gap-4 text-ink">
        Accounts (locations, product lines or audiences)
        <span className="label text-ink">{accounts}</span>
      </label>
      <input
        id="mas-accounts"
        type="range"
        min={1}
        max={25}
        value={accounts}
        onChange={(e) => setAccounts(Number(e.target.value))}
        className="mt-3 w-full accent-[color:var(--clr-header)]"
      />
      <label htmlFor="mas-platforms" className="mt-6 flex items-baseline justify-between gap-4 text-ink">
        Platforms per account
        <span className="label text-ink">{platforms}</span>
      </label>
      <input
        id="mas-platforms"
        type="range"
        min={1}
        max={PLATFORMS.length}
        value={platforms}
        onChange={(e) => setPlatforms(Number(e.target.value))}
        className="mt-3 w-full accent-[color:var(--clr-header)]"
      />
      <p className="label mt-3 text-text-muted">{PLATFORMS.slice(0, platforms).join(", ")}</p>
      <p className="h1 mt-8 border-t border-divider pt-6 text-ink">
        ${total.toLocaleString("en-US")}
        <span className="p-l ml-2 text-muted">a month</span>
      </p>
      <p className="p-s mt-3 text-muted">
        {seats} account-platforms at ${per} each.
        {per < 250 ? " Volume price applied." : ` $200 each from ${VOLUME_FROM} account-platforms.`}
        {minApplied ? ` Plans start at ${MIN_SEATS} account-platforms.` : ""}
      </p>
    </div>
  );
}
