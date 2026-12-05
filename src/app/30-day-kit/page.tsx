import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Arrow from "@/components/home/Arrow";
import { catBgFor } from "@/components/kit/categories";
import { buildKit, defaultHousehold } from "@/data/kit-rules";
import { monthChecked, monthParts, monthSources, stationCannot, stationRuns } from "@/data/month-guide";
import { monthKcalPerDay } from "@/data/month-kit";

export const metadata: Metadata = {
  title: "30 day emergency kit: UK month-long list",
  description:
    "An optional step up from the government's 3 days: what a UK household needs to stay safe, warm, fed and able to cook for a month. Water, food, cooking, warmth, power and safety.",
  alternates: { canonical: "/30-day-kit" },
};

const sample = { ...defaultHousehold, adults: 2, list: "30-days" as const, days: 30 };
const { lines } = buildKit(sample);
const byId = new Map(lines.map((l) => [l.id, l]));

function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function ThirtyDayKitPage() {
  const kcal = monthKcalPerDay(sample);

  return (
    <main>
      <PageIntro
        title="30 day kit"
        lede={
          <p>
            Enough to stay safe, warm, fed and able to cook for a month, if power, water, payments or shops are
            disrupted. It is an optional step up. The government asks for 3 days.
          </p>
        }
      >
        <Link href="/checklist?list=30-days#your-kit" className="btn btn-primary btn-lg">
          make my 30 day list <Arrow />
        </Link>
        <Link href="/safety" className="arrow-link">
          stay safe at home <Arrow size={18} />
        </Link>
      </PageIntro>

      {/* Safety first, and hard to miss. */}
      <section aria-labelledby="safe-h" className="border-b-[3px] border-ink bg-ink text-paper [&_:focus-visible]:outline-cat-power">
        <div className="wrap py-9 min-[900px]:grid min-[900px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] min-[900px]:gap-16 min-[900px]:py-12">
          <div>
            <h2 id="safe-h" className="h-sub text-paper">
              never use a stove, barbecue or charcoal indoors
            </h2>
            <p className="mt-3 max-w-[52ch] text-[1.125rem] leading-snug">
              Camping stoves, barbecues, charcoal and fire pits give off carbon monoxide. It kills. Cook outside, keep
              gas canisters cool and aired, and never run a petrol generator indoors.
            </p>
          </div>
          <div className="mt-6 min-[900px]:mt-0">
            <Link
              href="/safety"
              className="btn btn-on-dark btn-lg"
            >
              read the safety page <Arrow />
            </Link>
            <p className="mt-4 text-[1.125rem]">
              In danger: call <a href="tel:999" className="font-extrabold text-paper underline underline-offset-4">999</a>. Unwell
              and unsure: <a href="tel:111" className="font-extrabold text-paper underline underline-offset-4">111</a>.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="who-h" className="border-b-[3px] border-ink py-14 min-[900px]:py-20">
        <div className="wrap">
          <h2 id="who-h" className="h-sub">
            who it is for
          </h2>
          <div className="measure mt-5 grid gap-4 text-[1.125rem] leading-relaxed">
            <p>
              Three days is the government&apos;s minimum, and it is where to start. Most households never need more.
              A month is for people who want more cover: a household that lives somewhere remote, has a
              health need, or simply wants to be able to ride out a long disruption without leaving home.
            </p>
            <p>
              You do not have to buy it all at once. Add a few things to each shop. Safety first, then water, then
              cooking, then food.
            </p>
            <p>
              <Link href="/checklist?list=72-hours#your-kit" className="font-bold">
                Start with the 72 hour list
              </Link>{" "}
              if you have not yet.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="parts-h" className="border-b-[3px] border-ink pb-16 pt-14 min-[900px]:pb-26 min-[900px]:pt-20">
        <div className="wrap">
          <h2 id="parts-h" className="h-section">
            nine parts
          </h2>
          <p className="mt-5 max-w-[56ch] text-lg text-ink-2">
            Amounts below are for 2 adults. About {kcal.toLocaleString("en-GB")} kcal a day, {(kcal * 30).toLocaleString("en-GB")} over
            the month. The planner works them out for your household.
          </p>
          <ol className="mt-10 border-b-8 border-ink">
            {monthParts.map((part, i) => (
              <li
                key={part.title}
                className="grid grid-cols-[3.5rem_1fr] gap-x-4.5 border-t-8 border-ink pb-9 pt-6 min-[900px]:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.2fr)] min-[900px]:gap-x-9 min-[900px]:pb-12 min-[900px]:pt-8"
              >
                <span
                  aria-hidden="true"
                  className="display grid h-16 w-14 place-items-center bg-ink text-[2.5rem] tabular-nums text-paper min-[900px]:h-24 min-[900px]:w-20 min-[900px]:text-[3.75rem]"
                  style={{ fontVariationSettings: '"wdth" 125' }}
                >
                  {i + 1}
                </span>
                <div className="pt-1 min-[900px]:pt-2">
                  <h3 className="h-sub flex items-center gap-3 lowercase">
                    <span
                      aria-hidden="true"
                      data-cat
                      className={`${catBgFor(part.categories[0])} inline-block size-4 flex-none border-2 border-ink`}
                    />
                    {part.title}
                  </h3>
                </div>
                <div className="col-start-2 mt-3.5 min-[900px]:col-start-3 min-[900px]:mt-2">
                  <p className="measure text-[1.0625rem] leading-relaxed min-[900px]:text-[1.1875rem]">{part.summary}</p>
                  <ul className="mt-4 border-t-[3px] border-ink">
                    {part.show
                      .map((id) => byId.get(id))
                      .filter((l): l is NonNullable<typeof l> => Boolean(l))
                      .map((l) => (
                        <li key={l.id} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-ink py-2 leading-snug">
                          <span className="font-bold">{l.item}</span>
                          <span className="tabular-nums text-ink-2">
                            {l.quantity.toLocaleString("en-GB")}
                            {l.unit ? ` ${l.unit}` : ""}
                          </span>
                        </li>
                      ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/checklist?list=30-days#your-kit" className="btn btn-primary btn-lg">
              make my 30 day list <Arrow />
            </Link>
            <p className="max-w-[48ch] text-[0.9375rem] leading-snug text-ink-2">
              Prices in the planner are our own rough estimates, not live prices. Some links earn us a small
              commission. As an Amazon Associate we earn from qualifying purchases.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="station-h" className="border-b-[3px] border-ink bg-hush py-14 min-[900px]:py-20">
        <div className="wrap">
          <h2 id="station-h" className="h-sub">
            what a small power station can and cannot run
          </h2>
          <div className="measure mt-5 grid gap-4 text-[1.125rem] leading-relaxed">
            <p>
              A power station is a big battery with sockets. It is good for small things that use little power, for
              a long time. It is poor at anything that makes heat.
            </p>
            <p>
              Power is measured in watts (W). A station stores a fixed amount, in watt-hours (Wh). A 500 Wh station
              runs a 10 W router for around 40 hours, allowing for losses. The same station would run a 2,000 W kettle
              for a few minutes, and many small stations cannot run it at all.
            </p>
          </div>
          <div className="mt-8 grid gap-8 min-[900px]:grid-cols-2 min-[900px]:gap-12">
            <div>
              <h3 className="text-[1.375rem]">yes: phones, lights, radio, router, laptop</h3>
              <ul className="mt-3 border-t-[3px] border-ink">
                {stationRuns.map((r) => (
                  <li key={r.what} className="flex flex-wrap justify-between gap-x-4 border-b border-ink py-2">
                    <span className="font-bold">{r.what}</span>
                    <span className="tabular-nums text-ink-2">{r.watts}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[1.375rem]">no: hob, oven, kettle, heater</h3>
              <ul className="mt-3 border-t-[3px] border-ink">
                {stationCannot.map((r) => (
                  <li key={r.what} className="flex flex-wrap justify-between gap-x-4 border-b border-ink py-2">
                    <span className="font-bold">{r.what}</span>
                    <span className="tabular-nums text-ink-2">{r.watts}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 max-w-[60ch] text-[0.9375rem] leading-snug text-ink-2">
            Typical figures. The label on each appliance gives its own. Cook with a camping stove, outdoors, and heat
            one room with layers.{" "}
            <Link href="/guides/heat-one-room" className="font-bold">
              How to heat one room
            </Link>
            .
          </p>
        </div>
      </section>

      <section aria-labelledby="sources-h" className="py-14 min-[900px]:py-20">
        <div className="wrap measure">
          <h2 id="sources-h" className="h-sub">
            where this comes from
          </h2>
          <ul className="mt-5 grid gap-3 text-[1.0625rem] leading-snug">
            {monthSources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-bold">
                  {s.label}
                </a>
                <span className="text-ink-2">, {s.publisher}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink-2">
            Sources checked {formatDate(monthChecked)}. Quantities beyond 3 days are the site&apos;s own planning figures,
            not official ones, and the list says so where they appear.
          </p>
          <ul className="mt-8 grid gap-2">
            <li>
              <Link href="/neighbour-plan" className="arrow-link">
                plan with friends and neighbours <Arrow size={18} />
              </Link>
            </li>
            <li>
              <Link href="/72-hour-kit" className="arrow-link">
                72 hour kits by household <Arrow size={18} />
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
