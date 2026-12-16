import { EGridKind } from './types.js';
/**
 * Footprint SIZE of a placed thing — how many tiles it occupies. Exclusive (a
 * thing is exactly one size), so it is a plain enum, not `*Flags`. Pure DATA:
 * `resolveFootprint` turns the size into a set of occupied cells built from grid
 * primitives, CENTRED on the anchor (except `Linear`, which is directional), so
 * a building sits in the middle of its base. Counts per tessellation:
 * `medium`=1, `linear`=2, `large`=3, `grand`=5, `huge`=7 hex / 9 square.
 *
 * Lives in `shared/grid` (not `board`) because footprint-on-a-grid is a pure
 * spatial concept the SCENARIO data model and the board engine BOTH consume —
 * keeping it here avoids a scenarios↔board import cycle.
 */
export var EBoardFootprint;
(function (EBoardFootprint) {
    /** Single cell — the default when a placement declares no size. */
    EBoardFootprint[EBoardFootprint["Medium"] = 0] = "Medium";
    /** Two cells in a line (a gatehouse straddling the road) — directional, not centred. */
    EBoardFootprint[EBoardFootprint["Linear"] = 1] = "Linear";
    /** A centred row of 3 (a market/tavern spanning its lane). */
    EBoardFootprint[EBoardFootprint["Large"] = 2] = "Large";
    /** A centred cluster of 5 (a tower and its yard). */
    EBoardFootprint[EBoardFootprint["Grand"] = 3] = "Grand";
    /** A keep-sized block — the anchor ring: 7 hex / 9 square (3×3). */
    EBoardFootprint[EBoardFootprint["Huge"] = 4] = "Huge";
})(EBoardFootprint || (EBoardFootprint = {}));
/**
 * Resolve the cells a placed thing occupies from its anchor and DATA size, for
 * the given grid. This is the ONLY footprint-shape authority — areas and actors
 * both route through it so occupancy stays consistent as the grid swaps live.
 *
 * Shapes are built from the grid's own primitives (`neighbors`/`rect`/`range`),
 * so they are correct at ANY anchor — a fixed offset table would be wrong on a
 * hex grid, where offset-coordinate deltas are not translation-invariant (they
 * depend on row parity). Every size is CENTRED on the anchor except `Linear`
 * (a directional 2-tile span). A bespoke per-kind `shape` override (tetris
 * buildings) wins over the size (offset space — exact for square; hex authors
 * keep the anchor on an even row per the parity note).
 */
export function resolveFootprint(grid, anchor, size = EBoardFootprint.Medium, shape) {
    const override = shape?.[grid.kind];
    if (override)
        return override.map(offset => ({ a: anchor.a + offset.a, b: anchor.b + offset.b }));
    const square = grid.kind === EGridKind.Square;
    switch (size) {
        case EBoardFootprint.Linear:
            // Anchor + its east neighbour (direction index 0 is +a in both grids).
            return withNeighbors(anchor, grid.neighbors(anchor), [0]);
        case EBoardFootprint.Large:
            // A centred row of 3 — the anchor flanked by two OPPOSITE neighbours, so
            // the building sits on the middle tile. Hex 0/3 are E/W; square 0/1 too.
            return withNeighbors(anchor, grid.neighbors(anchor), [0, square ? 1 : 3]);
        case EBoardFootprint.Grand:
            // A centred cluster of 5. Hex: anchor + two opposite pairs (E/W + NE/SW).
            // Square: the plus — anchor + all four orthogonal neighbours.
            return withNeighbors(anchor, grid.neighbors(anchor), square ? [0, 1, 2, 3] : [0, 3, 1, 4]);
        case EBoardFootprint.Huge:
            // 3×3 centred (square) / the 7-cell ring (hex) — symmetric either way.
            return square ? grid.rect(3, 3, anchor) : grid.range(1, anchor);
        case EBoardFootprint.Medium:
        default:
            return [{ ...anchor }];
    }
}
/** Anchor plus the neighbours at the given direction indices (missing = skipped). */
function withNeighbors(anchor, neighbors, indices) {
    const cells = [{ ...anchor }];
    for (const index of indices) {
        const neighbor = neighbors[index];
        if (neighbor)
            cells.push(neighbor);
    }
    return cells;
}
