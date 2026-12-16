import type { IGrid, IGridCoord } from './types.js';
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
export declare enum EBoardFootprint {
    /** Single cell — the default when a placement declares no size. */
    Medium = 0,
    /** Two cells in a line (a gatehouse straddling the road) — directional, not centred. */
    Linear = 1,
    /** A centred row of 3 (a market/tavern spanning its lane). */
    Large = 2,
    /** A centred cluster of 5 (a tower and its yard). */
    Grand = 3,
    /** A keep-sized block — the anchor ring: 7 hex / 9 square (3×3). */
    Huge = 4
}
/**
 * A bespoke footprint authored directly as offset cells relative to the anchor,
 * per tessellation (tetris shapes that no size category captures). A kind absent
 * from the map falls back to the `size`, then to a single cell. Offsets are in
 * the same offset coordinates as {@link IGridCoord}.
 */
export type TBoardFootprintShape = Partial<Record<EGridKind, IGridCoord[]>>;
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
export declare function resolveFootprint(grid: IGrid, anchor: IGridCoord, size?: EBoardFootprint, shape?: TBoardFootprintShape): IGridCoord[];
