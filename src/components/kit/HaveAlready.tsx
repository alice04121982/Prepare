import { Check } from "lucide-react";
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
  { id: "loo", label: "loo roll, bin bags" },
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
  plain = false,
  title = "got any of these already?",
}: {
  lineIds: string[];
  has: (id: string) => boolean;
  onToggle: (id: string) => void;
  /** Inside another panel: no border of its own, two tiles across. */
  plain?: boolean;
  title?: string;
}) {
  const choices = COMMON.filter((c) => lineIds.includes(c.id));
  if (!choices.length) return null;

  return (
    <section aria-labelledby="have-h" className={`no-print p-3.5 min-[900px]:p-5 ${plain ? "" : "border-[3px] border-ink"}`}>
      <h3 id="have-h" className={plain ? "text-[1.5rem]" : "h-sub"}>
        {title}
      </h3>
      <p className="mt-1 text-ink-2">Tap them to take them off.</p>
      <ul className={`mt-4 grid grid-cols-2 gap-2 ${plain ? "" : "min-[1200px]:grid-cols-4"}`}>
        {choices.map((c) => {
          const on = has(c.id);
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onToggle(c.id)}
                className={`flex h-full min-h-14 w-full items-center gap-2 rounded-[4px] border-2 border-ink px-2 py-1.5 text-left text-[0.9375rem] font-bold leading-tight focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink ${on ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-[var(--hover)]"}`}
              >
                {/* On a paper patch so the drawing reads on a filled tile too */}
                <span className="grid h-9 w-9 flex-none place-items-center rounded-[3px] bg-paper">
                  <Pictogram lineId={c.id} className="h-8 w-8" />
                </span>
                <span className="min-w-0 flex-1">{c.label}</span>
                {on ? <Check aria-hidden="true" size={18} strokeWidth={3} className="flex-none" /> : null}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
