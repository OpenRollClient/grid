# @openrollclient/grid

`npm install @openrollclient/grid`

Square and hex grid geometry, cell indexing, and bounded pathfinding for
TypeScript and JavaScript. The package has no runtime dependencies.

```ts
import { createGrid, EGridKind, findWeightedPath } from '@openrollclient/grid'

const grid = createGrid(EGridKind.HexPointy)
const route = findWeightedPath(grid, { a: 0, b: 0 }, { a: 3, b: 2 }, {
  isBlocked: cell => cell.a === 1 && cell.b === 0,
  isEdgeBlocked: () => false,
  cost: () => 1,
  maxCost: 20,
  maxExpandedNodes: 200,
})
```

Cells use integer `{ a, b }` coordinates for column and row. Hex grids convert
offset coordinates internally, so changing the grid kind preserves the same cell
slots. Layout points and corners use an abstract, unit-spaced coordinate system.
Apply your own world scale when rendering.

- `SquareGrid`, `HexGrid`, and `createGrid` supply the same `IGrid` contract.
- `GridCellIndex` associates values with the cells they cover.
- `findPath`, `findWeightedPath`, `findWeightedReachable`, and `reachableCells`
  let callers supply their own movement constraints.
- `offsetRect`, `offsetDisc`, `ringCells`, and `resolveFootprint` provide
  reusable cell shapes.

## Release archive

[Download the built npm archive](https://github.com/OpenRollClient/grid/releases/tag/v0.1.0). Install the downloaded file with `npm install ./openrollclient-grid-0.1.0.tgz`.
