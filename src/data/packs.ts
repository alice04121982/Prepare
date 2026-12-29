import type { KitLine } from "@/data/kit-rules";
import { productsFor, type Product, type Tier } from "@/data/products";

/**
 * Turns planner lines into Amazon basket buys. A price is estimated from the
 * middle of each product's price band (Amazon forbids quoting live prices
 * that can go stale, so pages say "about").
 */

/**
 * Lines bought once and kept, as opposed to food, water and supplies that
 * are used up. Most of a pack's price is this kit, and many homes already
 * own some of it, so the page shows the two figures apart.
 */
const KIT_ONCE = new Set(["torch", "lantern", "powerbank", "radio", "firstaid", "tin-opener", "water-extra", "purify"]);

export type PackBuy = { line: KitLine; product: Product; quantity: number; cost: number };

/** "£15 to £25" gives 20; "£1 to £2" gives 1.5. */
export function midPrice(band: string): number {
  const nums = [...band.matchAll(/\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));
  if (!nums.length) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

/**
 * How many of `product` cover `line`. Most lines count units directly. The
 * no-cook line counts days, so it is multiplied by the people eating.
 */
function packUnits(line: KitLine, product: Product, people: number): number {
  const units = line.id === "nocook" ? line.quantity * people : line.quantity;
  // Rounded before ceil so a fractional pack size (8 / 9) cannot tip an
  // exact fit up by one through floating point error.
  const exact = (units * (product.share ?? 1)) / (product.unitsPerProduct ?? 1);
  return Math.max(1, Math.ceil(Math.round(exact * 1e6) / 1e6));
}

/**
 * The products that cover a set of planner lines, in one price tier. A line
 * split across products (share) buys each part; otherwise the first product
 * is the buy.
 */
export function buysFor(lines: KitLine[], people: number, tier: Tier = "regular"): PackBuy[] {
  return lines.flatMap((line) => {
    // Grab bag lines borrow their product from the home line (productsFrom).
    const options = productsFor(line.id.startsWith("gb-") ? (line.productsFrom ?? line.id) : line.id, tier);
    const shared = options.filter((p) => p.share);
    const chosen = shared.length ? shared : options.slice(0, 1);
    return chosen.map((product) => {
      const quantity = packUnits(line, product, people);
      return { line, product, quantity, cost: quantity * midPrice(product.priceBand) };
    });
  });
}

/** The estimate and its two parts, for any set of buys: all of a pack, or what the reader has left ticked. */
export function packTotals(buys: PackBuy[]): { estimate: number; kitOnce: number; supplies: number } {
  const sum = (list: PackBuy[]) => Math.round(list.reduce((total, b) => total + b.cost, 0));
  return {
    estimate: sum(buys),
    kitOnce: sum(buys.filter((b) => KIT_ONCE.has(b.line.id))),
    supplies: sum(buys.filter((b) => !KIT_ONCE.has(b.line.id))),
  };
}
