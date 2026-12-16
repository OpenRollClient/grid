import type { IGrid } from './types.js';
import { EGridKind } from './types.js';
export { GridCellIndex } from './cell-index.js';
export { discContains, discDistance, inscribedDiscRadius, offsetDisc } from './disc.js';
export { EBoardFootprint, resolveFootprint } from './footprint.js';
export { HexGrid } from './hex.js';
export { findPath, findWeightedPath, findWeightedReachable } from './path.js';
export { reachableCells, visitReachableCells } from './reach.js';
export { offsetRect } from './rect.js';
export { ringCells } from './ring.js';
export { SquareGrid } from './square.js';
export { EGridKind } from './types.js';
export type { IGridCellIndex, IGridCellIndexEntry } from './cell-index.js';
export type { TBoardFootprintShape } from './footprint.js';
export type { IFindPathOptions, IFindWeightedPathOptions, IWeightedPath, IWeightedReachCell } from './path.js';
export type { IReachCell, IReachOptions, IReachWalkOptions } from './reach.js';
export type { IGrid, IGridCoord, IGridPoint } from './types.js';
/** Build a grid strategy for a tessellation kind. */
export declare function createGrid(kind: EGridKind): IGrid;
