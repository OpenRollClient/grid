import type { IGrid, IGridCoord } from './types.js';
/** Layout distance of a slot centre from the grid origin. */
export declare function discDistance(grid: IGrid, cell: IGridCoord): number;
/** Does the circle of layout `radius` around the grid origin contain this slot's centre? */
export declare function discContains(grid: IGrid, radius: number, cell: IGridCoord): boolean;
/**
 * The largest layout radius whose circle, centred on the grid origin, stays
 * inside the `cols × rows` offset rectangle: the nearest rectangle edge, probed
 * on both row/column parities because hex edge slots shear by half a slot.
 * Square and hex share the answer's meaning — a circle of tiles when zoomed out.
 */
export declare function inscribedDiscRadius(grid: IGrid, cols: number, rows: number): number;
/** Every slot whose centre lies within layout `radius` of the grid origin, row by row like {@link IGrid.rect}. */
export declare function offsetDisc(grid: IGrid, radius: number): IGridCoord[];
