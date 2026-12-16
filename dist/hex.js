import { offsetRect } from './rect.js';
import { EGridKind } from './types.js';
/**
 * Hex grid. The PUBLIC coordinate is OFFSET (`a = column`, `b = row`) — the same
 * tessellation-stable slot square uses, so a hex↔square swap never shifts a cell
 * (see {@link IGridCoord}). All hex geometry/adjacency is done in AXIAL space and
 * converted at the boundary, so callers never see axial. Pointy-top uses odd-r
 * offset, flat-top odd-q. Reference: redblobgames.com/grids/hexagons.
 */
const SQRT3 = Math.sqrt(3);
/**
 * World size (circumradius) of a hex, chosen so a hex CELL matches a SQUARE cell
 * on a tessellation swap. A canonical unit hex (circumradius 1, redblobgames)
 * has neighbour spacing √3 ≈ 1.73 and ~2.6× the area of a unit square — under
 * the board's single worldScale it dwarfs the square grid. Sizing the hex to
 * `1/√3` makes its neighbour spacing exactly 1 — the same unit pitch the square
 * grid uses (`cellToPoint = {a,b}`), so tiles read the same size and one step is
 * the same world distance either way. Applied to `cellToPoint`/`corners` (and
 * inverted in `pointToCell`); every metric consumer (world projection, tile
 * geometry, footprints, camera fit, picking) cascades from these.
 */
const HEX_SIZE = 1 / SQRT3;
const AXIAL_DIRECTIONS = [
    { q: 1, r: 0 },
    { q: 1, r: -1 },
    { q: 0, r: -1 },
    { q: -1, r: 0 },
    { q: -1, r: 1 },
    { q: 0, r: 1 },
];
function axialRound(qf, rf) {
    const sf = -qf - rf;
    let q = Math.round(qf);
    let r = Math.round(rf);
    const s = Math.round(sf);
    const dq = Math.abs(q - qf);
    const dr = Math.abs(r - rf);
    const ds = Math.abs(s - sf);
    if (dq > dr && dq > ds)
        q = -r - s;
    else if (dr > ds)
        r = -q - s;
    return { q, r };
}
function axialDistance(a, b) {
    return (Math.abs(a.q - b.q) + Math.abs(a.q + a.r - b.q - b.r) + Math.abs(a.r - b.r)) / 2;
}
export class HexGrid {
    kind;
    constructor(kind = EGridKind.HexPointy) {
        this.kind = kind;
    }
    // offset ↔ axial (the only place the two representations meet)
    toAxial(cell) {
        if (this.kind === EGridKind.HexFlat) {
            // odd-q: col = a, row = b
            return { q: cell.a, r: cell.b - (cell.a - (cell.a & 1)) / 2 };
        }
        // odd-r: col = a, row = b
        return { q: cell.a - (cell.b - (cell.b & 1)) / 2, r: cell.b };
    }
    toOffset(axial) {
        if (this.kind === EGridKind.HexFlat) {
            return { a: axial.q, b: axial.r + (axial.q - (axial.q & 1)) / 2 };
        }
        return { a: axial.q + (axial.r - (axial.r & 1)) / 2, b: axial.r };
    }
    neighbors(cell) {
        const axial = this.toAxial(cell);
        return AXIAL_DIRECTIONS.map(d => this.toOffset({ q: axial.q + d.q, r: axial.r + d.r }));
    }
    distance(a, b) {
        return axialDistance(this.toAxial(a), this.toAxial(b));
    }
    line(a, b) {
        const from = this.toAxial(a);
        const to = this.toAxial(b);
        const n = axialDistance(from, to);
        if (n === 0)
            return [{ a: a.a, b: a.b }];
        const out = [];
        for (let i = 0; i <= n; i++) {
            const t = i / n;
            out.push(this.toOffset(axialRound(from.q + (to.q - from.q) * t, from.r + (to.r - from.r) * t)));
        }
        return out;
    }
    range(radius, center = { a: 0, b: 0 }) {
        const axialCenter = this.toAxial(center);
        const cells = [];
        for (let dq = -radius; dq <= radius; dq++) {
            for (let dr = Math.max(-radius, -dq - radius); dr <= Math.min(radius, -dq + radius); dr++) {
                cells.push(this.toOffset({ q: axialCenter.q + dq, r: axialCenter.r + dr }));
            }
        }
        return cells;
    }
    rect(cols, rows, origin = { a: 0, b: 0 }) {
        // Offset coords ARE the rectangle — identical slot list to the square grid;
        // only cellToPoint below turns them into a hex brick layout.
        return offsetRect(cols, rows, origin);
    }
    cellToPoint(cell) {
        const { q, r } = this.toAxial(cell);
        if (this.kind === EGridKind.HexFlat) {
            return { x: (3 / 2) * q * HEX_SIZE, y: SQRT3 * (r + q / 2) * HEX_SIZE };
        }
        return { x: SQRT3 * (q + r / 2) * HEX_SIZE, y: (3 / 2) * r * HEX_SIZE };
    }
    pointToCell(point) {
        // Undo the hex sizing before the canonical unit-hex inverse.
        const px = point.x / HEX_SIZE;
        const py = point.y / HEX_SIZE;
        if (this.kind === EGridKind.HexFlat) {
            const q = (2 / 3) * px;
            const r = (-1 / 3) * px + (SQRT3 / 3) * py;
            return this.toOffset(axialRound(q, r));
        }
        const q = (SQRT3 / 3) * px - (1 / 3) * py;
        const r = (2 / 3) * py;
        return this.toOffset(axialRound(q, r));
    }
    corners() {
        // Pointy-top starts at -30°, flat-top at 0°. Radius is HEX_SIZE so the tile
        // fills its (normalized) cell — same size as a square cell.
        const start = this.kind === EGridKind.HexFlat ? 0 : -30;
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 180) * (60 * i + start);
            pts.push({ x: Math.cos(angle) * HEX_SIZE, y: Math.sin(angle) * HEX_SIZE });
        }
        return pts;
    }
    cellKey(cell) {
        return `${cell.a},${cell.b}`;
    }
    cellEquals(a, b) {
        return a.a === b.a && a.b === b.b;
    }
}
