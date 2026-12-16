import type { IGrid, IGridCoord } from './types.js';
/**
 * Generic per-cell data index over a grid: maps an arbitrary payload `T` onto
 * grid coordinates, keyed through the grid's own `cellKey` so the SAME index
 * works unchanged under hex or square tessellation. This is the seam a
 * fog-of-war mark or a navmesh bake walks — pure and stateless beyond its own
 * map, so it is trivial to snapshot, diff, or throw away and rebuild after a
 * tessellation swap. Grid-agnostic on purpose: board menu now, battle maps
 * later, written once.
 */
export interface IGridCellIndexEntry<T> {
    cell: IGridCoord;
    value: T;
}
export interface IGridCellIndex<T> {
    readonly size: number;
    set(cell: IGridCoord, value: T): void;
    get(cell: IGridCoord): T | undefined;
    has(cell: IGridCoord): boolean;
    delete(cell: IGridCoord): boolean;
    clear(): void;
    /** Every indexed cell, in insertion order of last `set`. */
    entries(): IGridCellIndexEntry<T>[];
    /** Indexed neighbours of `cell` (unindexed neighbours are omitted, not
     *  reported as gaps) — the walk a navmesh bake needs. */
    neighborEntries(cell: IGridCoord): IGridCellIndexEntry<T>[];
}
export declare class GridCellIndex<T> implements IGridCellIndex<T> {
    private readonly _grid;
    private readonly _cells;
    private readonly _values;
    constructor(grid: IGrid);
    get size(): number;
    set(cell: IGridCoord, value: T): void;
    get(cell: IGridCoord): T | undefined;
    has(cell: IGridCoord): boolean;
    delete(cell: IGridCoord): boolean;
    clear(): void;
    entries(): IGridCellIndexEntry<T>[];
    neighborEntries(cell: IGridCoord): IGridCellIndexEntry<T>[];
}
