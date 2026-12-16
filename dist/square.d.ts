import type { IGrid, IGridCoord, IGridPoint } from './types.js';
import { EGridKind } from './types.js';
export declare class SquareGrid implements IGrid {
    readonly kind = EGridKind.Square;
    neighbors(cell: IGridCoord): IGridCoord[];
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
    distance(a: IGridCoord, b: IGridCoord): number;
    line(a: IGridCoord, b: IGridCoord): IGridCoord[];
    /** The Manhattan disc — see {@link distance} for why this is a diamond, not a box. */
    range(radius: number, center?: IGridCoord): IGridCoord[];
    rect(cols: number, rows: number, origin?: IGridCoord): IGridCoord[];
    cellToPoint(cell: IGridCoord): IGridPoint;
    pointToCell(point: IGridPoint): IGridCoord;
    corners(): IGridPoint[];
    cellKey(cell: IGridCoord): string;
    cellEquals(a: IGridCoord, b: IGridCoord): boolean;
}
