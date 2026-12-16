import { HexGrid } from './hex.js';
import { SquareGrid } from './square.js';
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
/** Build a grid strategy for a tessellation kind. */
export function createGrid(kind) {
    switch (kind) {
        case EGridKind.Square:
            return new SquareGrid();
        case EGridKind.HexFlat:
            return new HexGrid(EGridKind.HexFlat);
        case EGridKind.HexPointy:
        default:
            return new HexGrid(EGridKind.HexPointy);
    }
}
