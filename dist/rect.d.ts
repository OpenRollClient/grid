import type { IGridCoord } from './types.js';
/**
 * A `cols × rows` block of OFFSET slots centred on `origin`. Shared by every
 * tessellation: because `{a,b}` is always column/row, the rectangle is identical
 * for square and hex, which is what makes the logical field agnostic of the
 * drawn tessellation (see {@link IGrid.rect}). Even dimensions bias the extra
 * slot toward the positive axis, matching a centred, origin-anchored block.
 */
export declare function offsetRect(cols: number, rows: number, origin?: IGridCoord): IGridCoord[];
