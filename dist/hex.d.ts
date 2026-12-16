import type { IGrid, IGridCoord, IGridPoint } from './types.js';
import { EGridKind } from './types.js';
export declare class HexGrid implements IGrid {
    readonly kind: EGridKind;
    constructor(kind?: EGridKind.HexPointy | EGridKind.HexFlat);
    private toAxial;
    private toOffset;
    neighbors(cell: IGridCoord): IGridCoord[];
    distance(a: IGridCoord, b: IGridCoord): number;
    line(a: IGridCoord, b: IGridCoord): IGridCoord[];
    range(radius: number, center?: IGridCoord): IGridCoord[];
    rect(cols: number, rows: number, origin?: IGridCoord): IGridCoord[];
    cellToPoint(cell: IGridCoord): IGridPoint;
    pointToCell(point: IGridPoint): IGridCoord;
    corners(): IGridPoint[];
    cellKey(cell: IGridCoord): string;
    cellEquals(a: IGridCoord, b: IGridCoord): boolean;
}
