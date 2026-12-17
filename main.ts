// Entry for "Kitchen Candle: An Inspired-by Mahogany Teakwood Recipe"
// (make.fun). Gate: UTF-8 text, 1-1000 characters.
// Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Mahogany Teakwood, inspired-by (an original blend from public notes only)
Makes one 198g candle in a 220ml jar.
Wax: 180g coconut-soy wax. Fragrance load: 18g total (10% of wax) - 7g mahogany fragrance oil, 5g black teakwood, 4g dark oak, 2g frosted lavender. Wick: one pre-tabbed cotton-core wick sized for a 75mm jar, about 2g.
1. Stick the wick to the centre of a clean, dry, heat-safe jar; hold it straight with a wick bar.
2. Melt the wax in a double boiler to 75C, never over direct heat.
3. Off the heat, cool to 65C, then stir in all 18g of fragrance slowly for 2 minutes, so the woods bind and the lavender stays frosty, not soapy.
4. Pour at 60C in one slow stream. Tap the jar to release bubbles; top up any sinkhole after 20 minutes.
5. Cure 7 days, lid on, before the first burn. Trim the wick to 5mm before every lighting.
Safety: burn on a heat-proof surface, never leave unattended, and stop when 1cm of wax remains.`;

function checkGate(text: string): void {
  if (text.length === 0 || text.length > 1000) {
    throw new Error(`entry is ${text.length} characters; gate wants 1-1000`);
  }
  if (text !== text.trim()) {
    throw new Error("entry must have no padding");
  }
  // The brief's weighable amounts must add up: 180g wax + 18g fragrance.
  const wax = 180;
  const fragrance = 7 + 5 + 4 + 2;
  if (fragrance !== 18 || wax + fragrance !== 198) {
    throw new Error("amounts do not add up to the stated 198g candle");
  }
}

function handIn(text: string): string {
  const candidates = [process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "output"];
  let lastError: unknown;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      const target = join(dir, "entry.txt");
      writeFileSync(target, text + "\n", "utf8");
      return target;
    } catch (err) {
      lastError = err;
    }
  }
  throw new Error(`could not write entry.txt: ${String(lastError)}`);
}

checkGate(RECIPE);
console.error(`entry.txt written to ${handIn(RECIPE)} (${RECIPE.length} chars)`);
console.log(RECIPE);
