/** The default edge predicate: flat ground everywhere. */
const NO_EDGE_BLOCKED = () => false;
/** Every cell reachable from `origin` within `options.maxSteps`, each tagged
 *  with the step count it was first reached at (shortest-path distance under
 *  unweighted BFS). */
export function reachableCells(grid, origin, options) {
    const results = [];
    visitReachableCells(grid, origin, options, (cell, steps) => {
        results.push({ cell, steps });
        return options.stopWhen?.(cell) ?? 0;
    });
    return results;
}
/** Visits each reached cell with its grid key. Returning 1 ends the search. */
export function visitReachableCells(grid, origin, options, visit) {
    const visited = new Set([grid.cellKey(origin)]);
    let frontier = [origin];
    const isEdgeBlocked = options.isEdgeBlocked ?? NO_EDGE_BLOCKED;
    for (let step = 1; step <= options.maxSteps && frontier.length > 0; step++) {
        const next = [];
        for (const cell of frontier) {
            for (const neighbor of grid.neighbors(cell)) {
                const key = grid.cellKey(neighbor);
                if (visited.has(key) || options.isBlocked(neighbor, key) || isEdgeBlocked(cell, neighbor))
                    continue;
                visited.add(key);
                if (visit(neighbor, step, key) === 1)
                    return;
                next.push(neighbor);
            }
        }
        frontier = next;
    }
}
