export function findPath(grid, from, to, options) {
    if (!Number.isSafeInteger(options.maxSteps) || options.maxSteps < 0)
        return undefined;
    return findWeightedPath(grid, from, to, unitCostOptions(options))?.cells;
}
/** Resolves several destinations with the same traversal and limits as individual findPath calls. */
export function findPaths(grid, from, destinations, options) {
    const found = new Map();
    if (!Number.isSafeInteger(options.maxSteps) || options.maxSteps < 0)
        return found;
    const pending = new Set();
    for (const to of destinations) {
        if (grid.cellEquals(from, to))
            found.set(grid.cellKey(to), [from]);
        else if (!options.isBlocked(to))
            pending.add(grid.cellKey(to));
    }
    if (pending.size > 0) {
        search(grid, from, undefined, unitCostOptions(options), (cell, key, parents) => {
            if (!pending.delete(key))
                return false;
            found.set(key, reconstruct(grid, parents, from, cell));
            return pending.size === 0;
        });
    }
    return found;
}
function unitCostOptions(options) {
    return {
        isBlocked: cell => options.isBlocked(cell),
        isEdgeBlocked: (from, to) => options.isEdgeBlocked?.(from, to) ?? false,
        cost: () => 1,
        maxCost: options.maxSteps,
        maxExpandedNodes: Math.min(65536, (2 * options.maxSteps + 1) ** 2),
    };
}
export function findWeightedPath(grid, from, to, options) {
    const result = search(grid, from, to, options);
    return result.path.cells.length > 0 ? result.path : undefined;
}
export function findWeightedReachable(grid, from, options) {
    return search(grid, from, undefined, options).reachable;
}
function search(grid, from, to, options, visit) {
    const result = { path: { cells: [], cost: 0, expandedNodes: 0 }, reachable: [] };
    if (!Number.isFinite(options.maxCost) || options.maxCost < 0 || !Number.isSafeInteger(options.maxExpandedNodes) || options.maxExpandedNodes < 1)
        return result;
    if (to && grid.cellEquals(from, to))
        return { path: { cells: [from], cost: 0, expandedNodes: 0 }, reachable: [] };
    if (to && options.isBlocked(to))
        return result;
    const cameFrom = new Map();
    const best = new Map([[grid.cellKey(from), 0]]);
    const closed = new Set();
    const frontier = [{ cell: from, cost: 0, order: 0 }];
    let order = 1;
    let expandedNodes = 0;
    while (frontier.length > 0 && expandedNodes < options.maxExpandedNodes) {
        const current = pop(frontier);
        if (!current)
            break;
        const key = grid.cellKey(current.cell);
        if (closed.has(key) || current.cost !== best.get(key))
            continue;
        closed.add(key);
        expandedNodes++;
        if (visit !== undefined) {
            if (visit(current.cell, key, cameFrom))
                break;
        }
        else if (!grid.cellEquals(current.cell, from))
            result.reachable.push({ cell: current.cell, cost: current.cost });
        if (to && grid.cellEquals(current.cell, to)) {
            result.path = { cells: reconstruct(grid, cameFrom, from, to), cost: current.cost, expandedNodes };
            return result;
        }
        for (const neighbor of grid.neighbors(current.cell)) {
            const neighborKey = grid.cellKey(neighbor);
            if (closed.has(neighborKey) || options.isBlocked(neighbor) || options.isEdgeBlocked(current.cell, neighbor))
                continue;
            const edgeCost = options.cost(current.cell, neighbor);
            if (edgeCost === undefined || !Number.isFinite(edgeCost) || edgeCost < 0)
                continue;
            const cost = current.cost + edgeCost;
            if (!Number.isFinite(cost) || cost > options.maxCost + 1e-9)
                continue;
            const previous = best.get(neighborKey);
            if (previous !== undefined && previous <= cost)
                continue;
            best.set(neighborKey, cost);
            cameFrom.set(neighborKey, current.cell);
            push(frontier, { cell: neighbor, cost, order: order++ });
        }
    }
    return result;
}
function precedes(left, right) {
    return left.cost < right.cost || (left.cost === right.cost && left.order < right.order);
}
function push(heap, node) {
    heap.push(node);
    let index = heap.length - 1;
    while (index > 0) {
        const parentIndex = Math.floor((index - 1) / 2);
        const parent = heap[parentIndex];
        if (!parent || !precedes(node, parent))
            break;
        heap[index] = parent;
        index = parentIndex;
    }
    heap[index] = node;
}
function pop(heap) {
    const first = heap[0];
    const last = heap.pop();
    if (!last || heap.length === 0)
        return first;
    let index = 0;
    for (;;) {
        const leftIndex = index * 2 + 1;
        const left = heap[leftIndex];
        if (!left)
            break;
        const right = heap[leftIndex + 1];
        const childIndex = right && precedes(right, left) ? leftIndex + 1 : leftIndex;
        const child = heap[childIndex];
        if (!child || !precedes(child, last))
            break;
        heap[index] = child;
        index = childIndex;
    }
    heap[index] = last;
    return first;
}
function reconstruct(grid, cameFrom, from, to) {
    const path = [to];
    let cursor = to;
    while (!grid.cellEquals(cursor, from)) {
        const previous = cameFrom.get(grid.cellKey(cursor));
        if (!previous)
            break;
        path.push(previous);
        cursor = previous;
    }
    return path.reverse();
}
