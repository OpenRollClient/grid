/**
 * Grid-agnostic spatial logic. A grid maps plain integer cell coordinates to an
 * abstract, unit-spaced 2D layout and answers adjacency / distance / range /
 * line queries. Square and hex tessellations implement the same `IGrid`
 * contract, so callers (board menu now, battle maps later) are written once and
 * the tessellation is a swappable strategy — data stays plain, the consumer
 * (e.g. the 3D front) owns only how a cell is drawn.
 */
/** Which tessellation a grid uses. Exclusive — not a bit field. */
export var EGridKind;
(function (EGridKind) {
    EGridKind[EGridKind["Square"] = 0] = "Square";
    EGridKind[EGridKind["HexPointy"] = 1] = "HexPointy";
    EGridKind[EGridKind["HexFlat"] = 2] = "HexFlat";
})(EGridKind || (EGridKind = {}));
