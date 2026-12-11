/**
 * Splits tiles into columns so the columns end as close to the same height as possible.
 *
 * Heights are relative to the column width (a 3:2 landscape photo is 0.667, a 2:3 portrait
 * 1.5), plus `gap`, the space between tiles as a fraction of the column width.
 *
 * 1. Place tiles, each into the currently shortest column (tried in album order and
 *    tallest-first; the more even result wins).
 * 2. Even out the bottoms: take two columns at a time and divide their tiles between them as
 *    evenly as possible (an exact subset-sum search, not a guess), keeping tiles in the column
 *    they're already in where that costs nothing. Repeat over every pair until no change
 *    narrows the gap between the tallest and shortest column.
 * 3. Within each column, keep tiles in album order.
 *
 * Returns the original indexes of the tiles in each column.
 */

/** Resolution of the even-split search: 0.5% of a column's width, about 2px on a desktop. */
const UNIT = 0.005;

export const balanceColumns = (heights: number[], columnCount: number, gap: number): number[][] => {
    if (columnCount <= 1) return [heights.map((_, index) => index)];

    // Each tile adds its own height plus one gap; every column has one gap too many, which
    // doesn't change how they compare.
    const cost = heights.map(height => height + gap);
    const sum = (column: number[]) => column.reduce((total, index) => total + cost[index], 0);
    const score = (columns: number[][]) => {
        const sums = columns.map(sum);
        const mean = sums.reduce((a, b) => a + b, 0) / sums.length;
        return {
            spread: Math.max(...sums) - Math.min(...sums),
            deviation: sums.reduce((total, s) => total + (s - mean) ** 2, 0),
        };
    };
    const better = (a: ReturnType<typeof score>, b: ReturnType<typeof score>) =>
        a.spread < b.spread - 1e-9 || (Math.abs(a.spread - b.spread) <= 1e-9 && a.deviation < b.deviation - 1e-9);

    // Two starting points, each evened out, keeping the better: album order (which tends to
    // keep the top of the gallery as the album runs) and tallest-first, which escapes
    // arrangements the pairwise step can't improve on its own.
    const albumOrder = cost.map((_, index) => index);
    const tallestFirst = [...albumOrder].sort((a, b) => cost[b] - cost[a] || a - b);
    let best: number[][] | null = null;
    for (const order of [albumOrder, tallestFirst]) {
        const columns = evenOut(fillShortestFirst(order, columnCount, cost), cost, score, better);
        if (!best || better(score(columns), score(best))) best = columns;
    }

    return best!.map(column => [...column].sort((x, y) => x - y));
};

/** Places tiles in the given order, each into the currently shortest column. */
const fillShortestFirst = (order: number[], columnCount: number, cost: number[]) => {
    const columns: number[][] = Array.from({ length: columnCount }, () => []);
    const sums = new Array(columnCount).fill(0);
    order.forEach(index => {
        const shortest = sums.indexOf(Math.min(...sums));
        columns[shortest].push(index);
        sums[shortest] += cost[index];
    });
    return columns;
};

/** Re-divides every pair of columns as evenly as possible until nothing improves. */
const evenOut = <S,>(columns: number[][], cost: number[], score: (c: number[][]) => S, better: (a: S, b: S) => boolean) => {
    // Bounded so unusual input can't stall rendering; real albums settle in a few rounds.
    for (let round = 0; round < 50; round++) {
        let improved = false;
        for (let a = 0; a < columns.length; a++) {
            for (let b = a + 1; b < columns.length; b++) {
                const [first, second] = splitEvenly(columns[a], columns[b], cost);
                const trial = columns.map((column, i) => (i === a ? first : i === b ? second : column));
                if (better(score(trial), score(columns))) {
                    columns = trial;
                    improved = true;
                }
            }
        }
        if (!improved) break;
    }
    return columns;
};

/**
 * Divides the tiles of two columns between them so their heights differ as little as
 * possible. Among equally even splits, earlier tiles (the top of the gallery) stay in the
 * column they were in.
 */
const splitEvenly = (columnA: number[], columnB: number[], cost: number[]): [number[], number[]] => {
    const tiles = [...columnA, ...columnB].sort((x, y) => x - y);
    const inA = new Set(columnA);
    const size = tiles.map(tile => Math.max(1, Math.round(cost[tile] / UNIT)));
    const total = size.reduce((a, b) => a + b, 0);

    // reach[k][s]: some choice among tiles k..end adds up to exactly s.
    const reach = Array.from({ length: tiles.length + 1 }, () => new Uint8Array(total + 1));
    reach[tiles.length][0] = 1;
    for (let k = tiles.length - 1; k >= 0; k--) {
        const next = reach[k + 1];
        const here = reach[k];
        for (let s = 0; s <= total; s++) {
            here[s] = next[s] | (s >= size[k] ? next[s - size[k]] : 0);
        }
    }

    // The reachable height for column A closest to half of the two columns together.
    let target = 0;
    for (let s = 0; s <= total; s++) {
        if (reach[0][s] && Math.abs(2 * s - total) < Math.abs(2 * target - total)) target = s;
    }

    // Walk from the first tile, keeping each where it was whenever the target stays reachable.
    const first: number[] = [];
    const second: number[] = [];
    let remaining = target;
    tiles.forEach((tile, k) => {
        const canTakeA = remaining >= size[k] && reach[k + 1][remaining - size[k]] === 1;
        const canLeave = reach[k + 1][remaining] === 1;
        if (canTakeA && (inA.has(tile) || !canLeave)) {
            first.push(tile);
            remaining -= size[k];
        } else {
            second.push(tile);
        }
    });
    return [first, second];
};
