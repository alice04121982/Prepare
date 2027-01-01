"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import AmazonBasketButton, { basketLabel } from "@/components/AmazonBasketButton";
import { Counter, OptionRow } from "@/components/kit/Controls";
import { HaveAlready } from "@/components/kit/HaveAlready";
import { TierPicker } from "@/components/kit/TierPicker";
import { kitLineKey } from "@/data/have-map";
import { buildKit, defaultHousehold, householdToQuery, type Household } from "@/data/kit-rules";
import { listForDays } from "@/data/lists";
import { buysFor, packTotals } from "@/data/packs";
import type { Tier } from "@/data/products";
import { DISCLOSURE } from "@/lib/amazon";
import { useHave } from "@/lib/have";

const LENGTHS = [
  { days: 3, label: "3 days" },
  { days: 14, label: "2 weeks" },
  { days: 30, label: "1 month" },
  { days: 90, label: "3 months" },
];
const TIERS: Tier[] = ["budget", "regular", "premium"];

/**
 * The home page journey: who is at home, what you have already, then one
 * button into the Amazon basket. It runs the planner's own engine, so the
 * basket is the same one /checklist would build for this household, and
 * "see the list" opens that page with the same answers.
 */
export default function QuickKit() {
  const [h, setH] = useState<Household>(defaultHousehold);
  const { have, toggle } = useHave();
  const set = <K extends keyof Household>(k: K, v: Household[K]) => setH((prev) => ({ ...prev, [k]: v }));

  const household = { ...h, list: listForDays(h.days) };
  const { lines } = buildKit(household);
  const toBuy = lines.filter((l) => !have.has(kitLineKey(l.id)));
  const tier: Tier = h.tier ?? "regular";
  const eating = h.adults + h.children;
  const buys = buysFor(toBuy, eating, tier);
  const estimates = Object.fromEntries(
    TIERS.map((t) => [t, packTotals(buysFor(toBuy, eating, t)).estimate]),
  ) as Record<Tier, number>;
  const people = eating + h.babies;
  // Named beside the button, because not every item changes the basket count.
  const takenOff = lines.filter((l) => have.has(kitLineKey(l.id))).map((l) => l.item.toLowerCase());
  const length = LENGTHS.find((l) => l.days === h.days)?.label ?? `${h.days} days`;
  const listHref = `/checklist${householdToQuery(household)}#your-kit`;

  return (
    <div id="your-basket" className="border-[3px] border-ink">
      <div className="min-[900px]:grid min-[900px]:grid-cols-2">
        <section aria-labelledby="who-h" className="min-[900px]:border-r-[3px] min-[900px]:border-ink">
          <h2 id="who-h" className="border-b-[3px] border-ink px-4.5 py-3 text-[1.5rem] min-[900px]:px-6">
            1. who&rsquo;s at home?
          </h2>
          <Counter label="Adults" value={h.adults} onChange={(v) => set("adults", v)} min={1} />
          <Counter label="Children (3 to 17)" value={h.children} onChange={(v) => set("children", v)} />
          <Counter label="Under 3s" value={h.babies} onChange={(v) => set("babies", v)} />
          <Counter label="Dogs" value={h.dogs} onChange={(v) => set("dogs", v)} />
          <Counter label="Cats" value={h.cats} onChange={(v) => set("cats", v)} />
          <details className="group/more">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4.5 py-2 font-extrabold leading-tight min-[900px]:px-6 [&::-webkit-details-marker]:hidden">
              <span>
                change days or price
                <span className="block text-[0.9375rem] font-normal text-ink-2">
                  {length}, {tier} price
                </span>
              </span>
              <ChevronDown aria-hidden="true" strokeWidth={3} className="flex-none group-open/more:rotate-180" />
            </summary>
            <fieldset className="border-t border-ink px-4.5 pb-4 pt-3 min-[900px]:px-6">
              <legend className="float-left mb-2.5 w-full font-extrabold">How long for</legend>
              <div className="clear-both grid grid-cols-2 gap-2">
                {LENGTHS.map((l) => (
                  <OptionRow
                    key={l.days}
                    type="radio"
                    name="home-days"
                    id={`home-days-${l.days}`}
                    checked={h.days === l.days}
                    onChange={() => set("days", l.days)}
                  >
                    {l.label}
                  </OptionRow>
                ))}
              </div>
            </fieldset>
            <div className="border-t border-ink">
              <TierPicker
                value={tier}
                onChange={(t) => set("tier", t === "regular" ? undefined : t)}
                estimates={estimates}
              />
            </div>
          </details>
        </section>

        <div className="border-t-[3px] border-ink min-[900px]:border-t-0">
          <HaveAlready plain title="2. got any of these already?" lineIds={lines.map((l) => l.id)} has={(id) => have.has(kitLineKey(id))} onToggle={(id) => toggle(kitLineKey(id))} />
        </div>
      </div>

      <h2 className="border-t-[3px] border-ink px-4.5 py-3 text-[1.5rem] min-[900px]:px-6">3. get your list</h2>

      {/* Stays at the foot of a phone screen until you reach its place, so the basket is always one tap away. */}
      <div className="sticky bottom-0 z-10 border-t-[3px] border-ink bg-paper px-3.5 py-3 min-[900px]:static min-[900px]:px-6 min-[900px]:py-5">
        <p aria-live="polite" className="mb-2 font-extrabold leading-snug">
          {people} {people === 1 ? "person" : "people"}, {length}
          {buys.length ? <span className="tabular-nums">, about &pound;{estimates[tier]}</span> : null}
        </p>
        {takenOff.length ? <p className="mb-2 text-sm leading-snug text-ink-2">Taken off: {takenOff.join(", ")}.</p> : null}
        {buys.length ? (
          <AmazonBasketButton
            items={buys.map((b) => ({ asin: b.product.asin, quantity: b.quantity }))}
            className="max-w-xl"
            note="You confirm on Amazon. We earn commission."
          >
            {basketLabel(buys.length)}
          </AmazonBasketButton>
        ) : (
          <p className="text-ink-2">You have taken everything off.</p>
        )}
      </div>
      <div className="border-t border-ink px-3.5 py-3 min-[900px]:px-6">
        <Link href={listHref} className="inline-flex min-h-11 items-center font-extrabold">
          see or change what is in it
        </Link>
        <p className="max-w-[70ch] text-sm leading-snug text-ink-2">
          {DISCLOSURE} Totals are our own rough guide. Some food and documents are not sold this way; the list shows them.
        </p>
      </div>
    </div>
  );
}
