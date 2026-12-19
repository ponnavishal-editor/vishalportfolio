import Image from "next/image";
import type { Shot } from "@/lib/site";

type Tile = { n: number; w: 1 | 2; h: 1 | 2 };

/** Packs the tiles the way CSS `grid-auto-flow: dense` does and says whether the block ends level with no holes. */
function level(tiles: Tile[], columns: number) {
  const taken: boolean[][] = [];
  const free = (r: number, c: number, t: Tile) => {
    for (let y = r; y < r + t.h; y++) for (let x = c; x < c + t.w; x++) if (x >= columns || taken[y]?.[x]) return false;
    return true;
  };
  for (const t of tiles) {
    let r = 0, c = 0;
    while (!free(r, c, t)) if (++c >= columns) { c = 0; r++; }
    for (let y = r; y < r + t.h; y++) for (let x = c; x < c + t.w; x++) (taken[y] ??= [])[x] = true;
  }
  return taken.every((row) => Array.from({ length: columns }, (_, x) => row[x]).every(Boolean));
}

/** Upright photos take one cell, landscapes two, and up to three uprights are doubled so the last row is always full. */
function arrange(shots: Shot[]): Tile[] {
  const tiles = shots.map((s, n): Tile => ({ n, w: s.width > s.height * 1.15 ? 2 : 1, h: 1 }));
  const cells = tiles.reduce((a, t) => a + t.w, 0), need = (4 - (cells % 4)) % 4;
  const big = [0, 3, 2, 1][need], upright = tiles.filter((t) => t.w === 1);
  for (let shift = 0; shift < upright.length; shift++) {
    const chosen = new Set(Array.from({ length: big }, (_, i) => upright[(shift + Math.floor((i * upright.length) / Math.max(big, 1))) % upright.length].n));
    const sized = tiles.map((t): Tile => (chosen.has(t.n) ? { ...t, w: 2, h: 2 } : t));
    // If a wide tile sits too near the end to pack, move the wide ones up a little at a time.
    for (let pull = 0; pull <= sized.length; pull++) {
      const tried = sized.map((t, i) => ({ t, at: t.w === 2 ? i - pull : i })).sort((a, b) => a.at - b.at).map((x) => x.t);
      if (level(tried, 4) && level(tried, 2)) return tried;
    }
  }
  return tiles;
}

/** Sets shot straight from the camera stay 2:3. Sets with social posts or squares use 4:5, so nothing is cut at the sides. */
export function shapeFor(shots: Shot[]) {
  const upright = shots.filter((s) => s.width <= s.height * 1.15), broad = upright.filter((s) => s.width > s.height * 0.72);
  return broad.length > upright.length * 0.15 ? 1.25 : 1.5;
}

/** A gallery where every photo has the same proportions and every row lines up. */
export default function PhotoGrid({ shots, alts, shape = shapeFor(shots) }: { shots: Shot[]; alts: string[]; shape?: number }) {
  return (
    <div className="photo-grid-box">
      <div className="photo-grid" style={{ "--shape": shape } as React.CSSProperties}>
        {arrange(shots).map(({ n, w, h }) => (
          <div key={shots[n].src} data-reveal className="relative overflow-hidden" style={{ gridColumn: `span ${w}`, gridRow: `span ${h}` }}>
            <Image src={shots[n].src} alt={alts[n]} fill sizes={w === 2 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"} className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
