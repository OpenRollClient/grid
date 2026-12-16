/**
 * Cells at EXACTLY `radius` steps from `center` — the hollow shell that
 * {@link IGrid.range} (a filled disc) does not give you on its own. Filters
 * `range`'s disc down to the `distance === radius` boundary, which works for
 * any `IGrid` implementation because `range(n)`/`distance` are a held
 * invariant (every cell in `range(n)` has `distance() <= n`, nothing outside
 * it does) — this needs no per-tessellation adjacency logic here. `radius <=
 * 0` is just the center cell.
 */
export function ringCells(grid, radius, center = { a: 0, b: 0 }) {
    if (radius <= 0)
        return [{ a: center.a, b: center.b }];
    return grid.range(radius, center).filter(cell => grid.distance(center, cell) === radius);
}
