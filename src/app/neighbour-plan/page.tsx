import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import PrintButton from "@/components/PrintButton";
import Arrow from "@/components/home/Arrow";
import {
  checkColumns,
  checkExample,
  checkRows,
  extraHelp,
  phonesDown,
  planHowTo,
  planNumbers,
  planSources,
  shareColumns,
  shareRows,
} from "@/data/neighbour-plan";

export const metadata: Metadata = {
  title: "Plan with friends and neighbours: a one-page template",
  description:
    "A one-page plan to print and fill in: who checks on whom, what you can share, and where to meet if phones are down.",
  alternates: { canonical: "/neighbour-plan" },
};

/** A ruled cell to write in by hand. Tall enough for handwriting, and it prints. */
const blank = "h-12 border border-ink align-top";
const th = "border border-ink bg-hush px-3 py-2 text-left align-bottom text-[0.9375rem] font-extrabold print:bg-white";

export default function NeighbourPlanPage() {
  return (
    <main data-print-sheet>
      <div className="no-print">
        <PageIntro
          title="plan with friends and neighbours"
          lede={
            <p>
              Help goes first to the people who need it most. A short plan with two or three people near you means
              nobody is missed, and everyone has someone to turn to. Print the sheet below and fill it in together.
            </p>
          }
        >
          <PrintButton label="print the sheet" />
          <Link href="/community" className="arrow-link">
            why neighbours matter <Arrow size={18} />
          </Link>
        </PageIntro>

        <section aria-labelledby="how-h" className="border-b-[3px] border-ink py-14 min-[900px]:py-20">
          <div className="wrap">
            <h2 id="how-h" className="h-sub">
              how to use it
            </h2>
            <ol className="mt-8 grid gap-x-10 gap-y-8 min-[900px]:grid-cols-3">
              {planHowTo.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 border-t-[3px] border-ink pt-5">
                  <span
                    aria-hidden="true"
                    className="display grid h-11 w-11 place-items-center bg-ink text-[1.5rem] tabular-nums text-paper"
                    style={{ fontVariationSettings: '"wdth" 115' }}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.3125rem] leading-tight">{s.title}</h3>
                    <p className="mt-2 text-[1.0625rem] leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      {/* The sheet. This is the part that prints, on one A4 page. */}
      <section aria-labelledby="sheet-h" className="py-12 print:py-0 min-[900px]:py-16">
        <div className="wrap">
          <p className="no-print mb-4 max-w-[52ch] text-[0.9375rem] leading-snug text-ink-2 min-[900px]:hidden">
            On a phone, the tables scroll sideways. It is easier to print the sheet and fill it in by hand.
          </p>
          <div className="border-[3px] border-ink bg-paper print:border-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-[10px] border-ink px-4 pb-3 pt-4 min-[900px]:px-6 print:px-0">
              <h2 id="sheet-h" className="h-sub">
                our street plan
              </h2>
              <p className="font-bold">
                Date: <span className="inline-block w-32 border-b border-ink align-bottom">&nbsp;</span>
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8 px-4 py-6 min-[900px]:px-6 print:gap-4 print:px-0 print:py-3">
              <section aria-labelledby="who-h" className="min-w-0">
                <h3 id="who-h" className="text-[1.375rem]">
                  1. who checks on whom
                </h3>
                <p className="mt-1 text-[0.9375rem] text-ink-2">{checkExample}</p>
                <div className="mt-3 overflow-x-auto" role="region" aria-label="Who checks on whom, scrolls sideways" tabIndex={0}>
                  <table className="w-full min-w-[30rem] border-collapse">
                    <caption className="sr-only">Who checks on whom: write one household per row</caption>
                    <thead>
                      <tr>
                        {checkColumns.map((c) => (
                          <th key={c} scope="col" className={th}>
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from({ length: checkRows }, (_, r) => (
                        <tr key={r}>
                          {checkColumns.map((c) => (
                            <td key={c} className={blank} />
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section aria-labelledby="share-h" className="min-w-0">
                <h3 id="share-h" className="text-[1.375rem]">
                  2. what we can share
                </h3>
                <div className="mt-3 overflow-x-auto" role="region" aria-label="What we can share, scrolls sideways" tabIndex={0}>
                  <table className="w-full min-w-[30rem] border-collapse">
                    <caption className="sr-only">What we can share, and who has it</caption>
                    <thead>
                      <tr>
                        {shareColumns.map((c) => (
                          <th key={c} scope="col" className={th}>
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {shareRows.map((r) => (
                        <tr key={r}>
                          <th scope="row" className="h-10 w-[42%] border border-ink px-3 py-2 text-left align-top font-normal">
                            {r}
                          </th>
                          <td className="border border-ink" />
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section aria-labelledby="phones-h" className="min-w-0">
                <h3 id="phones-h" className="text-[1.375rem]">
                  3. if phones are down
                </h3>
                <dl className="mt-3 border-t-[3px] border-ink">
                  {phonesDown.map((p) => (
                    <div
                      key={p.label}
                      className="grid gap-x-6 border-b border-ink py-2.5 min-[700px]:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"
                    >
                      <dt>
                        <span className="font-extrabold">{p.label}</span>
                        <span className="block text-[0.875rem] leading-snug text-ink-2">{p.hint}</span>
                      </dt>
                      <dd className="mt-2 h-9 border-b border-ink min-[700px]:mt-0" />
                    </div>
                  ))}
                </dl>
              </section>

              <section aria-labelledby="help-h" className="min-w-0">
                <h3 id="help-h" className="text-[1.375rem]">
                  4. who may need extra help
                </h3>
                <p className="mt-1 text-[0.9375rem] text-ink-2">Only with their agreement. Write first names only.</p>
                <ul className="mt-3 grid gap-x-8 gap-y-2 min-[900px]:grid-cols-2">
                  {extraHelp.map((e) => (
                    <li key={e} className="flex gap-3 leading-snug">
                      <span aria-hidden="true" className="mt-[0.2em] h-4 w-4 flex-none border-2 border-ink" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 h-9 border-b border-ink" />
              </section>

              <section aria-labelledby="nums-h" className="min-w-0">
                <h3 id="nums-h" className="text-[1.375rem]">
                  5. numbers to keep
                </h3>
                <ul className="mt-3 grid gap-x-8 border-t-[3px] border-ink min-[900px]:grid-cols-2">
                  {planNumbers.map((n) => (
                    <li key={n.number} className="flex items-baseline gap-4 border-b border-ink py-2">
                      <strong className="min-w-[8.5rem] text-[1.1875rem] tabular-nums">{n.number}</strong>
                      <span className="text-ink-2">{n.what}</span>
                    </li>
                  ))}
                  <li className="flex items-baseline gap-4 border-b border-ink py-2">
                    <strong className="min-w-[8.5rem]">Our council</strong>
                    <span className="h-6 flex-1" />
                  </li>
                  <li className="flex items-baseline gap-4 border-b border-ink py-2">
                    <strong className="min-w-[8.5rem]">Out-of-area contact</strong>
                    <span className="h-6 flex-1" />
                  </li>
                </ul>
              </section>
            </div>

            <p className="border-t-[3px] border-ink px-4 py-3 text-[0.875rem] leading-snug min-[900px]:px-6 print:px-0">
              Keep this sheet indoors. Only share a phone number or address with the person&apos;s agreement, and do not
              post it online. stayprepared.co.uk/neighbour-plan
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="src-h" className="no-print border-t-[3px] border-ink py-14 min-[900px]:py-20">
        <div className="wrap measure">
          <h2 id="src-h" className="h-sub">
            where this comes from
          </h2>
          <ul className="mt-5 grid gap-3 text-[1.0625rem] leading-snug">
            {planSources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-bold">
                  {s.label}
                </a>
                <span className="text-ink-2">, {s.publisher}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/safety" className="arrow-link">
              stay safe at home <Arrow size={18} />
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
