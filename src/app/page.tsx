import type { Metadata } from "next";
import Link from "next/link";
import QuickKit from "@/components/home/QuickKit";
import { nationsNote, officialChannels, officialChannelsIntro } from "@/data/official-channels";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: { absolute: "Stay Prepared: UK prepper checklist and emergency kit" },
  description:
    "Prepping made simple for UK homes. Say who is at home and what you have, then get your emergency kit list for power cuts and water cuts.",
};

const more = [
  { href: "/what-you-can-do-now", label: "what you can do now, for free" },
  { href: "/what-might-stop", label: "what might stop, and for how long" },
  { href: "/worried", label: "frightened by the news? start here" },
  { href: "/community", label: "talk to your neighbours" },
];

const row = "flex min-h-14 items-center border-b border-ink py-3 text-lg font-extrabold";

export default function Home() {
  return (
    <main>
      <div className="wrap pb-10 pt-8 min-[900px]:pb-16 min-[900px]:pt-14">
        <h1
          className="display max-w-[20ch] text-[clamp(2.25rem,10vw,4rem)]"
          style={{ fontVariationSettings: '"wdth" 108' }}
        >
          what to keep at home for an emergency
        </h1>
        <p className="mt-3 max-w-[46ch] text-[1.1875rem] leading-normal">
          A free list for power cuts, water cuts and empty shelves, with amounts for your household.
        </p>
        <div className="mt-6 min-[900px]:mt-8">
          <QuickKit />
        </div>
      </div>

      <nav aria-label="More help" className="wrap pb-16">
        <ul className="border-t-[3px] border-ink">
          {more.map((m) => (
            <li key={m.href}>
              <Link href={m.href} className={row}>
                {m.label}
              </Link>
            </li>
          ))}
          <li>
            <a href="/offline-guide" download="Offline guide.html" className={row}>
              download the offline guide
            </a>
          </li>
          <li className="border-b border-ink">
            <details>
              <summary className="flex min-h-14 cursor-pointer items-center py-3 text-lg font-extrabold">
                in an emergency, go to official sources
              </summary>
              <p className="max-w-[60ch]">{officialChannelsIntro}</p>
              <ul className="mt-3 border-t border-ink">
                {officialChannels.map((c) => (
                  <li key={c.name} className="border-b border-ink py-3">
                    <p className="font-extrabold">
                      {c.url ? (
                        <a href={c.url} target="_blank" rel="noopener noreferrer">
                          {c.name}
                        </a>
                      ) : (
                        c.name
                      )}
                    </p>
                    <p className="leading-snug">{c.what}</p>
                  </li>
                ))}
              </ul>
              <p className="py-3 text-[0.9375rem] text-ink-2">{nationsNote}</p>
            </details>
          </li>
        </ul>
      </nav>
    </main>
  );
}
