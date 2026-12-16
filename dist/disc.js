const EPSILON = 1e-9;
/** Layout distance of a slot centre from the grid origin. */
export function discDistance(grid, cell) {
    const point = grid.cellToPoint(cell);
    return Math.hypot(point.x, point.y);
}
/** Does the circle of layout `radius` around the grid origin contain this slot's centre? */
export function discContains(grid, radius, cell) {
    return discDistance(grid, cell) <= radius + EPSILON;
}
/**
 * The largest layout radius whose circle, centred on the grid origin, stays
 * inside the `cols × rows` offset rectangle: the nearest rectangle edge, probed
 * on both row/column parities because hex edge slots shear by half a slot.
 * Square and hex share the answer's meaning — a circle of tiles when zoomed out.
 */
export function inscribedDiscRadius(grid, cols, rows) {
    if (cols <= 0 || rows <= 0)
        return 0;
    const a0 = -Math.floor((cols - 1) / 2);
    const b0 = -Math.floor((rows - 1) / 2);
    const a1 = a0 + cols - 1;
    const b1 = b0 + rows - 1;
    let radius = Number.POSITIVE_INFINITY;
    for (const a of [a0, a1]) {
        for (const b of [b0, Math.min(b0 + 1, b1), Math.max(b1 - 1, b0), b1])
            radius = Math.min(radius, Math.abs(grid.cellToPoint({ a, b }).x));
    }
    for (const b of [b0, b1]) {
        for (const a of [a0, Math.min(a0 + 1, a1), Math.max(a1 - 1, a0), a1])
            radius = Math.min(radius, Math.abs(grid.cellToPoint({ a, b }).y));
    }
    return radius;
}
/** Every slot whose centre lies within layout `radius` of the grid origin, row by row like {@link IGrid.rect}. */
export function offsetDisc(grid, radius) {
    if (radius < 0)
        return [];
    const low = grid.pointToCell({ x: -radius, y: -radius });
    const high = grid.pointToCell({ x: radius, y: radius });
    const aMin = Math.min(low.a, high.a) - 2;
    const aMax = Math.max(low.a, high.a) + 2;
    const bMin = Math.min(low.b, high.b) - 2;
    const bMax = Math.max(low.b, high.b) + 2;
    const cells = [];
    for (let b = bMin; b <= bMax; b++) {
        for (let a = aMin; a <= aMax; a++) {
            const cell = { a, b };
            if (discContains(grid, radius, cell))
                cells.push(cell);
        }
    }
    return cells;
}
