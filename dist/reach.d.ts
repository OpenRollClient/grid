import type { IGrid, IGridCoord } from './types.js';
/**
 * Bounded BFS reachability from `origin`, respecting an obstacle predicate —
 * the generic "how far can this token move/see" primitive, shared by any
 * feature that needs obstacle-aware range (move highlighting, fog of war,
 * threat/aura radii) instead of each re-deriving its own BFS. Grid-agnostic:
 * adjacency comes from the injected {@link IGrid}. `origin` itself is never
 * checked and never appears in the result.
 */
export interface IReachOptions {
    /** Cells that cannot be entered (occupied, out of bounds…). */
    isBlocked(cell: IGridCoord): boolean;
    /** Whether the STEP from one cell to an adjacent one is impassable — the
     *  same EDGE predicate `findPath` carries, so reach and path cannot
     *  disagree about where a cliff stands. Omitted = flat ground. */
    isEdgeBlocked?(from: IGridCoord, to: IGridCoord): boolean;
    /** Furthest step count to explore. */
    maxSteps: number;
    /** Stop after this newly reached cell when the caller has enough results.
     * Omitted means explore the entire bounded range. */
    stopWhen?(cell: IGridCoord): number;
}
export interface IReachWalkOptions extends Omit<IReachOptions, 'isBlocked' | 'stopWhen'> {
    /** Cells that cannot be entered, with the key already resolved by the grid. */
    isBlocked(cell: IGridCoord, key: string): boolean;
}
export interface IReachCell {
    cell: IGridCoord;
    /** Steps from `origin` — 1 for an adjacent, unblocked cell. */
    steps: number;
}
/** Every cell reachable from `origin` within `options.maxSteps`, each tagged
 *  with the step count it was first reached at (shortest-path distance under
 *  unweighted BFS). */
export declare function reachableCells(grid: IGrid, origin: IGridCoord, options: IReachOptions): IReachCell[];
/** Visits each reached cell with its grid key. Returning 1 ends the search. */
export declare function visitReachableCells(grid: IGrid, origin: IGridCoord, options: IReachWalkOptions, visit: (cell: IGridCoord, steps: number, key: string) => number): void;
