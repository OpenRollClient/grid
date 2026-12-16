/**
 * A `cols × rows` block of OFFSET slots centred on `origin`. Shared by every
 * tessellation: because `{a,b}` is always column/row, the rectangle is identical
 * for square and hex, which is what makes the logical field agnostic of the
 * drawn tessellation (see {@link IGrid.rect}). Even dimensions bias the extra
 * slot toward the positive axis, matching a centred, origin-anchored block.
 */
export function offsetRect(cols, rows, origin = { a: 0, b: 0 }) {
    const a0 = origin.a - Math.floor((cols - 1) / 2);
    const b0 = origin.b - Math.floor((rows - 1) / 2);
    const cells = [];
    for (let db = 0; db < rows; db++) {
        for (let da = 0; da < cols; da++) {
            cells.push({ a: a0 + da, b: b0 + db });
        }
    }
    return cells;
}
