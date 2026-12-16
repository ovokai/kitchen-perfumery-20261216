// Kitchen Perfumery: an original inspired-by recipe from public notes only.
// Step 1: define the entry text (gram weights sum to 10.0 g of oils).
const entry = `Bleu-inspired kitchen perfume (original, from public notes)
Makes 50 g; oils total 10.0 g:
Top: lemon 1.8 g, mint 0.6 g (2.4 g)
Heart: grapefruit 1.6 g, ginger 1.0 g (2.6 g)
Base: cedarwood 2.2 g, sandalwood 2.0 g, incense 0.8 g (5.0 g)
Plus perfumer's alcohol 40.0 g.
1. Tare a clean glass bottle on a kitchen scale.
2. Weigh in base, then heart, then top oils.
3. Swirl 1 minute.
4. Add alcohol slowly, cap, shake gently 30 seconds.
5. Label and date it. Macerate 2 weeks in a cool, dark cupboard; shake daily for week 1, then leave still.
6. Store capped away from heat and sun; use within 6 months.
Safety: patch-test first - dab one drop of the diluted blend on your inner forearm, wait 24 hours, and skip it if it itches or reddens. Keep from eyes and flames.
`;

// Step 2: resolve the output directory the grader provides.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Step 3: create the directory if needed (never remove or chmod it).
mkdirSync(outDir, { recursive: true });

// Step 4: write the entry file.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

// Step 5: make the output file readable.
chmodSync(outPath, 0o644);
