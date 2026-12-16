export class GridCellIndex {
    _grid;
    _cells = new Map();
    _values = new Map();
    constructor(grid) {
        this._grid = grid;
    }
    get size() {
        return this._values.size;
    }
    set(cell, value) {
        const key = this._grid.cellKey(cell);
        this._cells.set(key, { a: cell.a, b: cell.b });
        this._values.set(key, value);
    }
    get(cell) {
        return this._values.get(this._grid.cellKey(cell));
    }
    has(cell) {
        return this._values.has(this._grid.cellKey(cell));
    }
    delete(cell) {
        const key = this._grid.cellKey(cell);
        this._cells.delete(key);
        return this._values.delete(key);
    }
    clear() {
        this._cells.clear();
        this._values.clear();
    }
    entries() {
        const out = [];
        for (const [key, value] of this._values) {
            const cell = this._cells.get(key);
            if (cell)
                out.push({ cell, value });
        }
        return out;
    }
    neighborEntries(cell) {
        const out = [];
        for (const neighbor of this._grid.neighbors(cell)) {
            const key = this._grid.cellKey(neighbor);
            const value = this._values.get(key);
            if (value === undefined)
                continue;
            out.push({ cell: neighbor, value });
        }
        return out;
    }
}
