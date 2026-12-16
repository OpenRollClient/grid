/**
 * Grid-agnostic spatial logic. A grid maps plain integer cell coordinates to an
 * abstract, unit-spaced 2D layout and answers adjacency / distance / range /
 * line queries. Square and hex tessellations implement the same `IGrid`
 * contract, so callers (board menu now, battle maps later) are written once and
 * the tessellation is a swappable strategy — data stays plain, the consumer
 * (e.g. the 3D front) owns only how a cell is drawn.
 */
/**
 * Plain integer cell coordinate — a tessellation-stable "slot". Both grids read
 * it as OFFSET coordinates (`a = column`, `b = row`), so the same `{a,b}` names
 * the same slot in square and hex alike: retessellating the board never shifts a
 * coordinate. Hex converts offset↔axial internally for its geometry/adjacency;
 * callers never see axial. The consumer (the 3D front) owns only how a slot is
 * drawn, not what it means.
 */
export interface IGridCoord {
    a: number;
    b: number;
}
/** Abstract, unit-spaced 2D layout point (before any world scaling by the consumer). */
export interface IGridPoint {
    x: number;
    y: number;
}
/** Which tessellation a grid uses. Exclusive — not a bit field. */
export declare enum EGridKind {
    Square = 0,
    HexPointy = 1,
    HexFlat = 2
}
/**
 * The strategy contract. All coordinates in and out are plain `IGridCoord`;
 * `cellToPoint`/`corners` are unit-spaced (the consumer multiplies by its own
 * world scale). Pure and stateless — safe to share and to hand out as a tool.
 */
export interface IGrid {
    readonly kind: EGridKind;
    /** Adjacent cells (4 for square, 6 for hex). */
    neighbors(cell: IGridCoord): IGridCoord[];
    /** Step distance between two cells in this tessellation. */
    distance(a: IGridCoord, b: IGridCoord): number;
    /** Cells along the straight line from `a` to `b` (inclusive) — for pathing. */
    line(a: IGridCoord, b: IGridCoord): IGridCoord[];
    /** Every cell within `radius` steps of `center` (inclusive). */
    range(radius: number, center?: IGridCoord): IGridCoord[];
    /**
     * A rectangular block of `cols × rows` slots centred on `origin` (default the
     * grid origin). Because `{a,b}` is offset (column/row) in every tessellation,
     * this returns the SAME slot list for square and hex — the logical DATA field.
     * It renders as a true rectangle in both (hex as an offset brick layout), so
     * the field is agnostic of the drawn tessellation. Radial queries stay on
     * `range`; rectangular extents come from here.
     */
    rect(cols: number, rows: number, origin?: IGridCoord): IGridCoord[];
    /** Abstract unit-spaced layout point for a cell centre. */
    cellToPoint(cell: IGridCoord): IGridPoint;
    /** Nearest cell to an abstract unit-spaced point (inverse of cellToPoint). */
    pointToCell(point: IGridPoint): IGridCoord;
    /** Unit cell corner offsets (relative to centre) — the consumer builds tile geometry from these. */
    corners(): IGridPoint[];
    /** Stable string key for a cell (map/set indexing). */
    cellKey(cell: IGridCoord): string;
    cellEquals(a: IGridCoord, b: IGridCoord): boolean;
}
