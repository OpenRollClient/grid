import type { IGrid, IGridCoord } from './types.js';
export interface IFindPathOptions {
    isBlocked(cell: IGridCoord): boolean;
    isEdgeBlocked?(from: IGridCoord, to: IGridCoord): boolean;
    maxSteps: number;
}
export interface IFindWeightedPathOptions {
    isBlocked(cell: IGridCoord): boolean;
    isEdgeBlocked(from: IGridCoord, to: IGridCoord): boolean;
    /** Undefined refuses an edge. Invalid numeric costs are also refused. */
    cost(from: IGridCoord, to: IGridCoord): number | undefined;
    maxCost: number;
    maxExpandedNodes: number;
}
export interface IWeightedPath {
    cells: IGridCoord[];
    cost: number;
    expandedNodes: number;
}
export interface IWeightedReachCell {
    cell: IGridCoord;
    cost: number;
}
export declare function findPath(grid: IGrid, from: IGridCoord, to: IGridCoord, options: IFindPathOptions): IGridCoord[] | undefined;
/** Resolves several destinations with the same traversal and limits as individual findPath calls. */
export declare function findPaths(grid: IGrid, from: IGridCoord, destinations: readonly IGridCoord[], options: IFindPathOptions): ReadonlyMap<string, IGridCoord[]>;
export declare function findWeightedPath(grid: IGrid, from: IGridCoord, to: IGridCoord, options: IFindWeightedPathOptions): IWeightedPath | undefined;
export declare function findWeightedReachable(grid: IGrid, from: IGridCoord, options: IFindWeightedPathOptions): IWeightedReachCell[];
