import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Callout from "@/components/Callout";
import Arrow from "@/components/home/Arrow";
import { coSymptoms, ifUnwell, safetyChecked, safetyNumbers, safetyRules, safetySources } from "@/data/safety";

export const metadata: Metadata = {
  title: "Stay safe at home: stoves, gas and generators",
  description:
    "Never use a stove, barbecue or charcoal indoors. How to store gas canisters, why generators stay outside, and who to call: 999, 111.",
  alternates: { canonical: "/safety" },
};

function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function SafetyPage() {
  return (
    <main>
      <PageIntro
        title="stay safe at home"
        lede={
          <p>
            When the power is off, most of the risk comes from how you cook and keep warm. Four rules cover almost
            all of it. Read them before you light anything.
          </p>
        }
      />

      {/* The numbers come first: someone in trouble should not have to scroll. */}
      <section aria-labelledby="now-h" className="border-b-[3px] border-ink bg-ink text-paper [&_:focus-visible]:outline-cat-power">
        <div className="wrap py-10 min-[900px]:py-14">
          <h2 id="now-h" className="h-sub text-paper">
            if someone is in danger now
          </h2>
          <p className="mt-3 max-w-[52ch] text-[1.125rem] leading-snug">
            Get into fresh air first. Then call.
          </p>
          <ul className="mt-6 grid gap-x-10 border-t-[3px] border-paper min-[900px]:grid-cols-2">
            {safetyNumbers.map((n) => (
              <li key={n.number} className="border-b border-[#5a5a5a] py-4">
                <a
                  href={`tel:${n.tel}`}
                  className="display inline-flex min-h-11 items-center text-[clamp(2rem,9vw,3rem)] tabular-nums text-paper no-underline hover:underline"
                  style={{ fontVariationSettings: '"wdth" 112' }}
                >
                  {n.number}
                  <span className="sr-only">: call</span>
                </a>
                <p className="mt-1 max-w-[40ch] leading-snug text-[#d6d6d6]">{n.what}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="rules-h" className="border-b-[3px] border-ink pb-16 pt-14 min-[900px]:pb-26 min-[900px]:pt-20">
        <div className="wrap">
          <h2 id="rules-h" className="h-section">
            four rules
          </h2>
          <p className="mt-5 max-w-[52ch] text-lg text-ink-2">
            Carbon monoxide has no smell, no colour and no taste. It is why these rules matter.
          </p>
          <ol className="mt-10 border-b-8 border-ink">
            {safetyRules.map((rule, i) => (
              <li
                key={rule.title}
                className="grid grid-cols-[3.5rem_1fr] gap-x-4.5 border-t-8 border-ink pb-9 pt-6 min-[900px]:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.1fr)] min-[900px]:gap-x-9 min-[900px]:pb-12 min-[900px]:pt-8"
              >
                <span
                  aria-hidden="true"
                  className="display grid h-16 w-14 place-items-center bg-ink text-[2.5rem] tabular-nums text-paper min-[900px]:h-24 min-[900px]:w-20 min-[900px]:text-[3.75rem]"
                  style={{ fontVariationSettings: '"wdth" 125' }}
                >
                  {i + 1}
                </span>
                <h3 className="h-sub pt-1 lowercase min-[900px]:pt-2">{rule.title}</h3>
                <div className="col-start-2 mt-3.5 min-[900px]:col-start-3 min-[900px]:mt-2">
                  <p className="measure text-[1.0625rem] leading-relaxed min-[900px]:text-[1.1875rem]">{rule.body}</p>
                  <ul className="measure mt-4 grid gap-2.5 text-[1.0625rem] leading-snug">
                    {rule.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.5em] h-2.5 w-2.5 flex-none bg-ink" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="unwell-h" className="border-b-[3px] border-ink bg-hush py-14 min-[900px]:py-20">
        <div className="wrap min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:gap-16">
          <div>
            <h2 id="unwell-h" className="h-sub">
              {ifUnwell.title}
            </h2>
            <ol className="mt-6 grid gap-3 text-[1.0625rem] leading-snug">
              {ifUnwell.steps.map((s, i) => (
                <li key={s} className="grid grid-cols-[2rem_1fr] gap-x-3">
                  <span aria-hidden="true" className="font-extrabold tabular-nums">
                    {i + 1}.
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-10 min-[900px]:mt-0">
            <Callout title="Signs of carbon monoxide poisoning">
              <ul className="grid gap-1.5">
                {coSymptoms.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="mt-3">
                These are easily mistaken for flu or food poisoning. If they ease when you leave the room, or others
                at home feel the same, suspect carbon monoxide.
              </p>
            </Callout>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-h" className="py-14 min-[900px]:py-20">
        <div className="wrap measure">
          <h2 id="more-h" className="h-sub">
            more on staying safe
          </h2>
          <ul className="mt-4 grid gap-2">
            <li>
              <Link href="/guides/cook-without-electricity" className="arrow-link">
                how to cook safely without electricity <Arrow size={18} />
              </Link>
            </li>
            <li>
              <Link href="/guides/heat-one-room" className="arrow-link">
                how to heat one room without central heating <Arrow size={18} />
              </Link>
            </li>
            <li>
              <Link href="/30-day-kit" className="arrow-link">
                the 30 day kit <Arrow size={18} />
              </Link>
            </li>
          </ul>

          <h2 id="sources-h" className="h-sub mt-14">
            where this comes from
          </h2>
          <ul className="mt-5 grid gap-3 text-[1.0625rem] leading-snug">
            {safetySources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-bold">
                  {s.label}
                </a>
                <span className="text-ink-2">, {s.publisher}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink-2">
            Sources checked {formatDate(safetyChecked)}. This page is general advice. Follow the maker&apos;s instructions
            for each stove, heater and generator.
          </p>
        </div>
      </section>
    </main>
  );
}
