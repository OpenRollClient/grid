import { offsetRect } from './rect.js';
import { EGridKind } from './types.js';
/**
 * Square grid (`a = column`, `b = row`). 4-neighbour orthogonal adjacency and
 * Manhattan distance — the square counterpart of the hex strategy, so board
 * logic written against `IGrid` runs unchanged when the tessellation is swapped.
 */
const ORTHOGONAL = [
    { a: 1, b: 0 },
    { a: -1, b: 0 },
    { a: 0, b: 1 },
    { a: 0, b: -1 },
];
export class SquareGrid {
    kind = EGridKind.Square;
    neighbors(cell) {
        return ORTHOGONAL.map(d => ({ a: cell.a + d.a, b: cell.b + d.b }));
    }
    /**
     * SEMANTICS DECISION: Manhattan, not Chebyshev. {@link neighbors} only offers
     * the 4 orthogonal directions — a diagonal step does not exist as a single
     * move on this grid — so a step already costs a Manhattan unit, and
     * `distance`/`range` must agree on that or every consumer that filters a
     * `range()` by `distance()` silently disagrees with the shape it was handed.
     * `range()` below returns the matching Manhattan disc (a diamond), never a
     * bounding box: every cell in `range(n)` has `distance() <= n`, and nothing
     * outside it does — the same invariant `HexGrid` holds. A future
     * diagonals-cost-the-same mode is Chebyshev and needs its own name, not a
     * silent redefinition here.
     */
    distance(a, b) {
        return Math.abs(a.a - b.a) + Math.abs(a.b - b.b);
    }
    line(a, b) {
        const n = Math.max(Math.abs(a.a - b.a), Math.abs(a.b - b.b));
        if (n === 0)
            return [{ a: a.a, b: a.b }];
        const out = [];
        for (let i = 0; i <= n; i++) {
            const t = i / n;
            out.push({ a: Math.round(a.a + (b.a - a.a) * t), b: Math.round(a.b + (b.b - a.b) * t) });
        }
        return out;
    }
    /** The Manhattan disc — see {@link distance} for why this is a diamond, not a box. */
    range(radius, center = { a: 0, b: 0 }) {
        const cells = [];
        for (let da = -radius; da <= radius; da++) {
            const maxDb = radius - Math.abs(da);
            for (let db = -maxDb; db <= maxDb; db++) {
                cells.push({ a: center.a + da, b: center.b + db });
            }
        }
        return cells;
    }
    rect(cols, rows, origin = { a: 0, b: 0 }) {
        return offsetRect(cols, rows, origin);
    }
    cellToPoint(cell) {
        return { x: cell.a, y: cell.b };
    }
    pointToCell(point) {
        return { a: Math.round(point.x), b: Math.round(point.y) };
    }
    corners() {
        return [
            { x: -0.5, y: -0.5 },
            { x: 0.5, y: -0.5 },
            { x: 0.5, y: 0.5 },
            { x: -0.5, y: 0.5 },
        ];
    }
    cellKey(cell) {
        return `${cell.a},${cell.b}`;
    }
    cellEquals(a, b) {
        return a.a === b.a && a.b === b.b;
    }
}
