"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  buildKit,
  daysLabel,
  defaultHousehold,
  householdToQuery,
  MAX_DAYS,
  MIN_DAYS,
  retailers,
  type Household,
  type Retailer,
} from "@/data/kit-rules";
import { ChevronDown, ExternalLink } from "lucide-react";
import { amazonProductUrl, productsFor, type Tier } from "@/data/products";
import { Counter, DaysControl, FixedDays, OptionRow, TickBox } from "@/components/kit/Controls";
import { HaveAlready } from "@/components/kit/HaveAlready";
import { ListPicker } from "@/components/kit/ListPicker";
import { TierPicker } from "@/components/kit/TierPicker";
import { StillToGetBar } from "@/components/kit/StillToGet";
import { catBgFor } from "@/components/kit/categories";
import { kitLineKey } from "@/data/have-map";
import { buysFor, packTotals } from "@/data/packs";
import AmazonBasketButton, { AddToBasketButton, basketLabel } from "@/components/AmazonBasketButton";
import { useHave } from "@/lib/have";
import { daysRangeFor, defaultDaysFor, listBySlug, listForDays, type ListSlug } from "@/data/lists";

import { DISCLOSURE, AMAZON_TAG as TAG, LIVE_PRICE_NOTE, PRICE_NOTE, priceTime, type Offers } from "@/lib/amazon";
import { AmazonPick } from "@/components/kit/AmazonPick";
import { Pictogram } from "@/components/kit/Pictogram";

/** Quick picks under the days stepper, per list. Without a list, the original three. */
/**
 * Quick lengths beside the days box. Any whole number from MIN_DAYS to
 * MAX_DAYS can be typed; the kit follows the number (see setDays below).
 */
const PRESETS = [
  { days: 3, note: "the government minimum" },
  { days: 14, note: "2 weeks" },
  { days: 30, note: "a month" },
  { days: 90, note: "3 months" },
];

/** Small solid block of a category's label colour, or plain paper for household lines. */
function Swatch({ category }: { category: string }) {
  return (
    <span
      aria-hidden="true"
      className={`${catBgFor(category)} mt-[0.3em] inline-block h-3.5 w-3.5 flex-none border-2 border-ink`}
    />
  );
}


/** The default buy view: the maker or specialist first, Amazon as the fallback. */
const MAKER_FIRST = {
  id: "maker",
  name: "Maker first",
  note: "Where the maker or a specialist sells it, buy there first. If they do not, use Amazon.",
} as const;

type ShopId = typeof MAKER_FIRST.id | Retailer["id"];

const amazon = retailers.find((r) => r.id === "amazon")!;

const externalLink =
  "inline-flex min-h-11 items-center gap-1.5 font-extrabold underline underline-offset-4 hover:decoration-4";


/** A closed section with its title as the control. The content stays in the page. */
function Fold({ title, id, className = "", children }: { title: ReactNode; id?: string; className?: string; children: ReactNode }) {
  return (
    <details id={id} className={`group/fold border-b border-ink ${className}`}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[1.1875rem] font-extrabold leading-snug [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown aria-hidden="true" strokeWidth={3} className="no-print flex-none group-open/fold:rotate-180" />
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}

/** Free option line, shown before any product on every buy view. */
function FreeOption({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p className="mt-1.5 text-[0.9375rem] leading-snug">
      <span className="font-extrabold">Free option:</span> {text}
    </p>
  );
}

/**
 * `offers` holds live Amazon prices and photos by ASIN, fetched on the server
 * through the Product Advertising API (src/lib/paapi.ts). Empty until the API
 * keys are set; until then every line shows its product name and link only.
 */
export default function KitPlanner({ initial, offers = {} }: { initial?: Household; offers?: Offers }) {
  const [h, setH] = useState<Household>(initial ?? defaultHousehold);
  // The shared record of what the household has: kept in this browser and
  // ticked from either this page or the checklist.
  const { have, ready: haveReady, toggle: toggleHave, clear: clearHave } = useHave();
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [shop, setShop] = useState<ShopId>(MAKER_FIRST.id);
  const retailer = retailers.find((r) => r.id === shop);
  const shopNote = retailer ? retailer.note : MAKER_FIRST.note;

  useEffect(() => {
    window.history.replaceState(null, "", householdToQuery(h));
  }, [h]);

  const { lines, tasks } = useMemo(() => buildKit(h), [h]);
  const categories = useMemo(() => [...new Set(lines.map((l) => l.category))], [lines]);
  const toBuy = lines.filter((l) => !have.has(kitLineKey(l.id)));
  const total = lines.length;
  const ticked = total - toBuy.length;
  const remaining = toBuy.length;
  const tier: Tier = h.tier ?? "regular";
  // Babies do not change pack sizes; the basket counts adults and children.
  const basketPeople = h.adults + h.children;
  const picks = toBuy
    .map((l) => ({ line: l, product: productsFor(l.productsFrom ?? l.id, tier)[0] }))
    .map(({ line, product }) => ({
      line,
      product,
      buyQty: product ? Math.max(1, Math.ceil(line.quantity / (product.unitsPerProduct ?? 1))) : 0,
    }));
  // The basket shares its rules with the homepage packs, so a line split
  // across products (tins as beans and soup) buys each part.
  const basketBuys = buysFor(toBuy, basketPeople, tier);
  // What the same basket would roughly cost in each range, for the picker.
  const estimates = Object.fromEntries(
    (["budget", "regular", "premium"] as const).map((t) => [t, packTotals(buysFor(toBuy, basketPeople, t)).estimate]),
  ) as Record<Tier, number>;
  const setTier = (t: Tier) => setH((prev) => ({ ...prev, tier: t === "regular" ? undefined : t }));
  const buysByLine = new Map<string, typeof basketBuys>();
  for (const b of basketBuys) buysByLine.set(b.line.id, [...(buysByLine.get(b.line.id) ?? []), b]);
  const livePrices = basketBuys.some((b) => offers[b.product.asin]?.price);
  const basket = basketBuys.length > 0;
  const asinCount = basketBuys.length;
  const groceriesLeft = toBuy.some((l) => (l.category === "Food" || l.id === "water") && !productsFor(l.id).length);

  const set = <K extends keyof Household>(k: K, v: Household[K]) => setH((prev) => ({ ...prev, [k]: v }));

  const list = h.list ? listBySlug(h.list) : undefined;
  const isGrabBag = h.list === "grab-bag";

  // A new list keeps the days if they fit its range, otherwise starts at its default.
  // Typing a length moves to the kit that covers it, or to "your own length"
  // when none does, so the kit shown always matches the days.
  const setDays = (days: number) => setH((prev) => ({ ...prev, days, list: listForDays(days) }));
  // "Your own length" (no list) keeps the days as they are.
  const chooseList = (slug: ListSlug | undefined) =>
    setH((prev) => {
      if (!slug) return { ...prev, list: undefined };
      const { min, max } = daysRangeFor(slug);
      const days = prev.days >= min && prev.days <= max ? prev.days : defaultDaysFor(slug);
      return { ...prev, list: slug, days };
    });

  const plainText = () => {
    const people = h.adults + h.children + h.babies;
    const name = list ? `${list.title} list` : "shopping list";
    const head = `Stay Prepared ${name}: ${people} ${people === 1 ? "person" : "people"}, ${daysLabel(h.days)}\n${window.location.href}\n`;
    const body = categories
      .map((c) => {
        const items = toBuy.filter((l) => l.category === c);
        if (!items.length) return "";
        return `\n${c}\n` + items.map((l) => `- ${l.quantity ? l.quantity + " " : ""}${l.unit ? l.unit + ": " : ""}${l.item}`).join("\n");
      })
      .join("\n");
    return head + body + "\n\nTo do\n" + tasks.map((t) => `- ${t.text}`).join("\n");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plainText());
      setCopyFailed(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Older browsers, and any page not served over https, refuse this.
      // Say so and name the two routes that do work.
      setCopyFailed(true);
    }
  };

  const people = h.adults + h.children + h.babies;

  const basketBlock = basket ? (
    <div className="mt-8 max-w-md">
      <AmazonBasketButton items={basketBuys.map((b) => ({ asin: b.product.asin, quantity: b.quantity }))}>
        {basketLabel(asinCount)}
      </AmazonBasketButton>
    </div>
  ) : null;

  return (
    <div className="wrap grid gap-10 pb-28 pt-8 min-[900px]:grid-cols-[22rem_minmax(0,1fr)] min-[900px]:gap-14 min-[900px]:pb-26 min-[900px]:pt-16">
      {/* Question 1: who is at home. Everything else is folded under it. */}
      <div className="no-print min-w-0">
        <div className="min-[900px]:sticky min-[900px]:top-6 min-[900px]:max-h-[calc(100vh-3rem)] min-[900px]:overflow-y-auto">
          <aside id="kit-household" aria-labelledby="kit-household-h" className="border-[3px] border-ink">
            <h2 id="kit-household-h" className="border-b-[3px] border-ink px-4.5 py-3 text-[1.5rem] min-[900px]:px-6">
              who&rsquo;s at home?
            </h2>
            <Counter label="Adults" value={h.adults} onChange={(v) => set("adults", v)} min={1} />
            <Counter label="Children (3 to 17)" value={h.children} onChange={(v) => set("children", v)} />
            <Counter label="Under 3s" value={h.babies} onChange={(v) => set("babies", v)} />
            <Counter label="Dogs" value={h.dogs} onChange={(v) => set("dogs", v)} />
            <Counter label="Cats" value={h.cats} onChange={(v) => set("cats", v)} />
            <details className="group/more">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4.5 py-2.5 font-extrabold leading-tight min-[900px]:px-6 [&::-webkit-details-marker]:hidden">
                <span>
                  change days, price and more
                  <span className="block text-[0.9375rem] font-normal text-ink-2">
                    {daysLabel(h.days)}, {tier} price
                  </span>
                </span>
                <ChevronDown aria-hidden="true" strokeWidth={3} className="flex-none group-open/more:rotate-180" />
              </summary>
              <ListPicker value={h.list} onChange={chooseList} />
              <div className="border-t-[3px] border-ink pt-2">
                {isGrabBag ? (
                  <FixedDays label="Packed for" value="3 days" note="Enough to carry. Bottled water covers the first day and the filter bottles the rest." />
                ) : (
                  <DaysControl value={h.days} onChange={setDays} min={MIN_DAYS} max={MAX_DAYS} presets={PRESETS} />
                )}
              </div>
              <div className="border-t-[3px] border-ink">
                <TierPicker value={tier} onChange={setTier} estimates={estimates} />
              </div>
              <div className="border-t-[3px] border-ink">
                <Counter label="Over 65s" value={h.over65} onChange={(v) => set("over65", v)} max={h.adults} />
                <div className="border-b border-ink px-4.5 py-3 min-[900px]:px-6">
                  <OptionRow type="checkbox" id="kit-med" checked={h.medicalNeeds} onChange={(v) => set("medicalNeeds", v)}>
                    Regular prescriptions or medical equipment
                  </OptionRow>
                </div>
                <fieldset hidden={isGrabBag} className="px-4.5 pb-4 pt-3 min-[900px]:px-6">
                  <legend className="float-left mb-2.5 w-full font-extrabold">Home</legend>
                  <div className="clear-both grid grid-cols-2 gap-2">
                    {(["flat", "house"] as const).map((t) => (
                      <OptionRow
                        key={t}
                        type="radio"
                        name="kit-home"
                        id={`kit-home-${t}`}
                        checked={h.homeType === t}
                        onChange={() => set("homeType", t)}
                      >
                        {t === "flat" ? "Flat" : "House"}
                      </OptionRow>
                    ))}
                  </div>
                </fieldset>
              </div>
            </details>
          </aside>
        </div>
      </div>

      <section aria-labelledby="buy" className="min-w-0">
        {/* Question 2 */}
        <HaveAlready
          lineIds={lines.map((l) => l.id)}
          has={(id) => have.has(kitLineKey(id))}
          onToggle={(id) => toggleHave(kitLineKey(id))}
        />

        {/* The answer: a count, a price and one button */}
        <div id="kit-send" className="mt-10 first:mt-0">
          <h2 id="buy" tabIndex={-1} className="scroll-mt-6 text-[clamp(2rem,8.6vw,3.5rem)]">
            {isGrabBag ? "your grab bag" : "your list"}
          </h2>
          <p className={`mt-2 text-lg font-extrabold ${haveReady ? "" : "invisible"}`}>
            <span className="tabular-nums">{remaining}</span> {remaining === 1 ? "thing" : "things"} for {people}{" "}
            {people === 1 ? "person" : "people"}
            {isGrabBag ? "" : `, ${daysLabel(h.days)}`}
          </p>
          {basket ? (
            <div className="no-print max-w-md">
              <p className={`mt-1 text-ink-2 ${haveReady ? "" : "invisible"}`}>
                <span className="tabular-nums">{asinCount}</span> {asinCount === 1 ? "product" : "products"} on Amazon,
                about <span className="tabular-nums">&pound;{estimates[tier]}</span>.
                {groceriesLeft ? " Some food is best bought at a supermarket." : ""}
              </p>
              <div className="mt-4">
                <AmazonBasketButton items={basketBuys.map((b) => ({ asin: b.product.asin, quantity: b.quantity }))}>
                  {basketLabel(asinCount)}
                </AmazonBasketButton>
              </div>
              <p className="mt-3 text-sm leading-snug text-ink-2">
                {DISCLOSURE} {PRICE_NOTE}
                {livePrices ? ` ${LIVE_PRICE_NOTE}` : ""}
              </p>
            </div>
          ) : (
            <p className="mt-2 max-w-[52ch] text-ink-2">
              {remaining
                ? "Nothing on your list is sold as a single Amazon product. See other shops below."
                : "You have taken everything off. Put things back below."}
            </p>
          )}
        </div>

        <p className="no-print mt-8 text-ink-2">Untick what you don&rsquo;t want. Tap a line to see why it is there.</p>
        {haveReady && ticked > 0 ? (
          <button
            type="button"
            onClick={clearHave}
            className="no-print min-h-11 font-bold underline underline-offset-4 hover:decoration-4"
          >
            put everything back
          </button>
        ) : null}

        <div id="kit-stage-1" className={`mt-3 border-ink ${toBuy.length ? "border-[3px]" : ""}`}>
          {categories.filter((c) => toBuy.some((l) => l.category === c)).map((c, gi) => {
            const items = toBuy.filter((l) => l.category === c);
            return (
              <section key={c} aria-labelledby={`kit-cat-${gi}`} className={gi ? "border-t-[3px] border-ink" : ""}>
                <h3
                  id={`kit-cat-${gi}`}
                  data-cat
                  className={`${catBgFor(c)} border-b-[3px] border-ink px-3.5 py-2 text-[1.25rem] lowercase min-[900px]:px-5`}
                >
                  {c}
                </h3>
                <ul className="divide-y divide-ink">
                  {items.map((l) => {
                    const key = kitLineKey(l.id);
                    const got = have.has(key);
                    return (
                      <li
                        key={l.id}
                        className={`grid grid-cols-[2.75rem_minmax(0,1fr)] content-start gap-x-2 px-1.5 py-1.5 break-inside-avoid min-[900px]:gap-x-4 min-[900px]:px-3.5 ${got ? "bg-hush" : ""}`}
                      >
                        <div className="pt-1">
                          <TickBox checked={!got} onChange={() => toggleHave(key)} label={`${l.item}: on the list`} />
                        </div>
                        <details className={`group/line min-w-0 ${got ? "text-ink-2" : ""}`}>
                          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-1.5 pr-2 [&::-webkit-details-marker]:hidden">
                            <span className="min-w-0">
                              <span className={`font-extrabold leading-snug ${got ? "line-through" : ""}`}>{l.item}</span>
                              {l.priority ? (
                                <span className="ml-2 whitespace-nowrap rounded-[3px] bg-ink px-1.5 py-0.5 text-[0.75rem] font-extrabold text-paper print:border print:border-ink print:bg-paper print:text-ink">
                                  Get first
                                </span>
                              ) : null}
                              {l.quantity || l.unit ? (
                                <span className="block text-[0.9375rem] leading-snug text-ink-2 tabular-nums">
                                  {l.quantity ? `${l.quantity} ` : ""}
                                  {l.unit}
                                </span>
                              ) : null}
                            </span>
                            <ChevronDown aria-hidden="true" size={20} strokeWidth={3} className="no-print flex-none group-open/line:rotate-180" />
                          </summary>
                          <div className="max-w-[62ch] pb-3 pr-2">
                            <p className="text-[0.9375rem] leading-snug text-ink-2">{l.basis}</p>
                            <FreeOption text={l.freeOption} />
                            {l.products?.length ? (
                              <ul className="no-print mt-2.5 flex flex-wrap gap-2">
                                {[...l.products]
                                  .sort((a, b) => (a.tier === "budget" ? -1 : b.tier === "budget" ? 1 : 0))
                                  .map((p) => (
                                    <li key={p.name} className="tag font-bold">
                                      {p.url ? (
                                        <a href={p.url} target="_blank" rel="noopener noreferrer sponsored" className="underline underline-offset-4 hover:decoration-4">
                                          {p.name}
                                        </a>
                                      ) : (
                                        p.name
                                      )}
                                      <span className="font-normal text-ink-2"> · {p.priceBand}</span>
                                    </li>
                                  ))}
                              </ul>
                            ) : null}
                            {!got
                              ? buysByLine.get(l.id)?.map((b) => (
                                  <div key={b.product.asin} className="no-print">
                                    <AmazonPick product={b.product} quantity={b.quantity} offer={offers[b.product.asin]} />
                                  </div>
                                ))
                              : null}
                          </div>
                        </details>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>

        {haveReady && ticked > 0 ? (
          <Fold id="kit-off" title={<span>taken off your list ({ticked})</span>} className="no-print mt-4 border-y-[3px] border-ink">
            <ul className="mt-3 divide-y divide-ink pb-2">
              {lines
                .filter((l) => have.has(kitLineKey(l.id)))
                .map((l) => (
                  <li key={l.id} className="flex items-center justify-between gap-3 py-2">
                    <span className="min-w-0 font-bold leading-snug">{l.item}</span>
                    <button
                      type="button"
                      onClick={() => toggleHave(kitLineKey(l.id))}
                      className="min-h-11 flex-none font-bold underline underline-offset-4 hover:decoration-4"
                    >
                      put back<span className="sr-only">: {l.item}</span>
                    </button>
                  </li>
                ))}
            </ul>
          </Fold>
        ) : null}

        <div className="no-print mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={copy} className="btn btn-secondary">
            {copyFailed ? "could not copy" : copied ? "copied" : "copy list"}
          </button>
          <button type="button" onClick={() => window.print()} className="btn btn-secondary">
            print
          </button>
          {copyFailed ? (
            <p role="status" className="basis-full max-w-[40ch] text-[0.9375rem] leading-snug text-ink-2">
              Your browser would not let the page copy the list. Print it instead, or select the list and copy it by hand.
            </p>
          ) : null}
        </div>

        <div className="mt-10 border-t-[3px] border-ink">
          <Fold id="kit-buy" title={<span id="more-shops">other shops, one item at a time</span>} className="no-print">
          <div className="mt-6 flex flex-wrap gap-2">
            {[MAKER_FIRST, ...retailers].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setShop(r.id)}
                aria-pressed={shop === r.id}
                className={`min-h-11 rounded-[4px] border-2 border-ink px-4 font-bold ${shop === r.id ? "bg-ink text-paper" : "bg-paper hover:bg-[var(--hover)]"}`}
              >
                {r.name}
              </button>
            ))}
          </div>
          <p className="mt-4 max-w-[60ch] text-ink-2">{shopNote}</p>

          {remaining === 0 ? null : shop === MAKER_FIRST.id ? (
            <>
              <ul className="mt-6 border-t-8 border-ink">
                {picks.map(({ line, product, buyQty }) => {
                  const makers = line.products?.filter((p) => p.url) ?? [];
                  const hasAmazon = !!product || !!line.search;
                  return (
                    <li key={line.id} className="border-b border-ink py-4">
                      <p className="flex items-start gap-2 text-lg font-extrabold leading-snug">
                        <Swatch category={line.category} />
                        {line.item}
                      </p>
                      <p className="mt-0.5 text-ink-2">
                        <span className="tabular-nums">{line.quantity}</span> {line.unit}
                      </p>
                      <FreeOption text={line.freeOption} />
                      {makers.map((p) => (
                        <p key={p.name} className="mt-1.5 flex flex-wrap items-center gap-x-2 leading-snug">
                          <span className="font-extrabold">From the maker:</span>
                          <a href={p.url} target="_blank" rel="noopener noreferrer sponsored" className={externalLink}>
                            {p.name} <ExternalLink size={14} strokeWidth={2.5} />
                          </a>
                          <span className="text-ink-2">{p.priceBand}</span>
                        </p>
                      ))}
                      {product ? (
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-2 leading-snug">
                          <span className="font-extrabold">{makers.length ? "Or on Amazon:" : "On Amazon:"}</span>
                          <span>
                            {product.name}, <span className="tabular-nums">{buyQty}</span> ×
                          </span>
                          <a
                            href={amazonProductUrl(product.asin, TAG)}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            className={externalLink}
                          >
                            View on Amazon <ExternalLink size={14} strokeWidth={2.5} />
                          </a>
                          <AddToBasketButton asin={product.asin} quantity={buyQty} name={product.name} className="no-print" />
                        </div>
                      ) : line.search ? (
                        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 leading-snug">
                          <span className="font-extrabold">{makers.length ? "Or on Amazon:" : "On Amazon:"}</span>
                          <a
                            href={amazon.search(line.search)}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            className={externalLink}
                          >
                            Search Amazon <ExternalLink size={14} strokeWidth={2.5} />
                          </a>
                        </p>
                      ) : null}
                      {!makers.length && !hasAmazon && !line.freeOption ? (
                        <p className="mt-1.5 text-ink-2">No shop needed.</p>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
              {basketBlock}
            </>
          ) : shop === "amazon" ? (
            <>
              <ul className="mt-6 border-t-8 border-ink">
                {picks.map(({ line, product, buyQty }) => (
                  <li
                    key={line.id}
                    className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 border-b border-ink py-4 min-[900px]:gap-x-6"
                  >
                    <div className="pt-1">
                      {product && offers[product.asin]?.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={offers[product.asin].image} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-14 w-14 object-contain" />
                      ) : product ? (
                        <Pictogram lineId={product.lineId} className="h-12 w-12" />
                      ) : null}
                    </div>
                    <div className="min-w-0">
                      <p className="flex items-start gap-2 text-[0.9375rem] font-bold leading-snug text-ink-2">
                        <Swatch category={line.category} />
                        {line.item}
                      </p>
                      <FreeOption text={line.freeOption} />
                      {product ? (
                        <>
                          <p className="mt-1 text-lg font-extrabold leading-snug">{product.name}</p>
                          <p className="mt-1 text-ink-2 tabular-nums">
                            Buy {buyQty}
                            {offers[product.asin]?.price
                              ? ` · ${offers[product.asin].price} each, price as of ${priceTime(offers[product.asin].fetchedAt)}`
                              : ""}
                            {product.verified ? " · checked by hand" : ""}
                          </p>
                          <a
                            href={amazonProductUrl(product.asin, TAG)}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            className={externalLink}
                          >
                            {offers[product.asin]?.price ? "View on Amazon" : "Check price on Amazon"}{" "}
                            <ExternalLink size={14} strokeWidth={2.5} />
                          </a>
                          <AddToBasketButton asin={product.asin} quantity={buyQty} name={product.name} className="no-print mt-2" />
                        </>
                      ) : (
                        <>
                          <p className="mt-1 text-ink-2">
                            <span className="tabular-nums">{line.quantity}</span> {line.unit}. Best bought at a supermarket, or search Amazon.
                          </p>
                          {line.search && retailer ? (
                            <a
                              href={retailer.search(line.search)}
                              target="_blank"
                              rel="noopener noreferrer sponsored"
                              className={externalLink}
                            >
                              Search Amazon <ExternalLink size={14} strokeWidth={2.5} />
                            </a>
                          ) : null}
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              {basketBlock}
            </>
          ) : retailer ? (
            <>
              <ul className="mt-6 border-t-8 border-ink">
                {picks
                  .filter(({ line }) => line.search)
                  .map(({ line }) => (
                    <li
                      key={line.id}
                      className="grid gap-x-6 border-b border-ink py-3.5 min-[900px]:grid-cols-[minmax(0,1fr)_auto] min-[900px]:items-center"
                    >
                      <div className="min-w-0">
                        <p className="flex items-start gap-2 font-extrabold leading-snug">
                          <Swatch category={line.category} />
                          {line.item}
                        </p>
                        <p className="mt-0.5 text-ink-2">
                          <span className="tabular-nums">{line.quantity}</span> {line.unit}
                        </p>
                        <FreeOption text={line.freeOption} />
                      </div>
                      <a
                        href={retailer.search(line.search!)}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className={externalLink}
                      >
                        Find at {retailer.name} <ExternalLink size={14} strokeWidth={2.5} />
                      </a>
                    </li>
                  ))}
              </ul>
              <p className="mt-5 max-w-2xl text-[0.9375rem] leading-snug text-ink-2">
                {retailer.name} cannot fill a basket from another site. Add each item there.
              </p>
            </>
          ) : null}
          </Fold>
          <Fold title="jobs to do, no shopping needed">
            <ul>
              {tasks.map((t) => (
                <li key={t.id} className="flex gap-3.5 border-t border-ink py-3.5 break-inside-avoid">
                  <span aria-hidden="true" className="mt-[0.45em] h-2.5 w-2.5 flex-none bg-ink" />
                  <span className="max-w-[65ch]">
                    {t.text}
                    {t.url ? (
                      <>
                        {" "}
                        <a href={t.url} target="_blank" rel="noopener noreferrer" className="font-extrabold hover:decoration-4">
                          {t.linkText ?? "More"}
                        </a>
                      </>
                    ) : null}
                  </span>
                </li>
              ))}
              <li className="border-t border-ink pt-3.5 text-ink-2">
                Put a date in the calendar to check the batteries and the food dates in six months.
              </li>
            </ul>
          </Fold>
        </div>
      </section>

      <StillToGetBar remaining={remaining} watch="kit-stage-1" hideOver={["kit-household", "kit-send", "kit-buy"]} />
    </div>
  );
}
