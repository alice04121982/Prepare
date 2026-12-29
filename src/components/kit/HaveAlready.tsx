import { DownArrow } from "@/components/kit/StillToGet";
import { Pictogram } from "@/components/kit/Pictogram";

/**
 * Things a home often has already. Water and food are left out on purpose:
 * a yes or no does not say how much there is. A choice that covers two
 * lines (they share one record in have-map.ts) names both.
 */
const COMMON = [
  { id: "torch", label: "torch" },
  { id: "batteries", label: "spare batteries" },
  { id: "radio", label: "battery radio" },
  { id: "powerbank", label: "power bank" },
  { id: "firstaid", label: "first aid kit" },
  { id: "tin-opener", label: "tin opener" },
  { id: "warmth", label: "blankets" },
  { id: "loo", label: "toilet roll and bin bags" },
];

/**
 * The optional question before the list: tap what you have and it comes off.
 * It writes to the same record as the list's tick boxes, so the two always
 * agree, and it never stands between the reader and the list. Hidden when
 * the kit has none of these lines (the grab bag is packed fresh).
 */
export function HaveAlready({
  lineIds,
  has,
  onToggle,
}: {
  lineIds: string[];
  has: (id: string) => boolean;
  onToggle: (id: string) => void;
}) {
  const choices = COMMON.filter((c) => lineIds.includes(c.id));
  if (!choices.length) return null;
  const any = choices.some((c) => has(c.id));

  return (
    <section aria-labelledby="have-h" className="no-print mt-10 border-[3px] border-ink p-3.5 min-[900px]:p-5">
      <h3 id="have-h" className="h-sub">
        got any of these already?
      </h3>
      <p className="mt-2 text-ink-2">Tap what you have and it comes off your list.</p>
      <ul className="mt-4 grid grid-cols-2 gap-2 min-[1100px]:grid-cols-4">
        {choices.map((c) => {
          const on = has(c.id);
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onToggle(c.id)}
                className={`flex h-full min-h-28 w-full flex-col items-center justify-center gap-1.5 rounded-[4px] border-2 border-ink px-2 py-3 text-center font-bold leading-tight focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink ${on ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-[var(--hover)]"}`}
              >
                {/* On a paper patch so the drawing reads on a filled tile too */}
                <span className="grid h-12 w-12 place-items-center rounded-[3px] bg-paper">
                  <Pictogram lineId={c.id} className="h-11 w-11" />
                </span>
                <span>{c.label}</span>
                <span aria-hidden="true" className={`text-[0.8125rem] font-normal ${on ? "" : "invisible"}`}>
                  got it
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <a href="#kit-stage-1" className="arrow-link mt-4">
        {any ? "see what I still need" : "skip to my list"} <DownArrow />
      </a>
    </section>
  );
}
