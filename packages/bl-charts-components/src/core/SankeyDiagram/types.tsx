/** A node (box) in the Sankey diagram. */
export type SankeyNode = {
    /** Unique identifier for the node */
    id: string;
    /** Display label shown next to the node. Defaults to the id when not provided */
    label?: string;
    /** Override the auto-assigned palette color for this node */
    color?: string;
};

/** A directional flow between two nodes. */
export type SankeyFlow = {
    /** ID of the source node */
    source: string;
    /** ID of the target node */
    target: string;
    /** Primary flow value — determines the visual thickness of the flow band */
    value: number;
    /** Optional secondary value shown in the tooltip (e.g. CO₂ footprint) */
    secondaryValue?: number;
};

export type SankeyDiagramProps = {
    /** Array of nodes to render */
    nodes: SankeyNode[];
    /** Array of flow objects defining the directional flows between nodes */
    flow: SankeyFlow[];
    /** Maximum height of the diagram in pixels. Default: 520 */
    height?: number;
    /** Maximum width of the diagram in pixels. Default: 960 */
    width?: number;
    /** Render text labels next to each node */
    showLabels?: boolean;
    /** Render each node's primary value below its label */
    showNodeValues?: boolean;
    /** Fill opacity of flow band paths (0.10–0.30). Default: 0.15 */
    flowOpacity?: number;
    /** Width of node rectangles in pixels. Default: 24 */
    nodeWidth?: 16 | 20 | 24 | 28 | 32 | 36 | 40;
    /** Vertical padding between nodes within the same column in pixels. Default: 20 */
    nodePadding?: number;
    /**
     * Per-level (column) color overrides. Index 0 = level 1, index 1 = level 2, etc.
     * When provided, all nodes in that level use the specified color.
     * A per-node `color` prop always takes precedence over this.
     */
    levelColors?: string[];
    /** Show a tooltip on hover. Default: true */
    tooltip?: boolean;
    /** Label for the primary (flow) value shown in the tooltip. Default: 'Energy' */
    primaryValueLabel?: string;
    /** Unit string appended to the primary value. Default: 'kWh' */
    primaryValueUnit?: string;
    /** Label for the optional secondary value shown in the tooltip. */
    secondaryValueLabel?: string;
    /** Unit string appended to the secondary value. Default: '' */
    secondaryValueUnit?: string;
    /** When true, the primary value unit is shown before the value (prefix). Default: false (suffix) */
    primaryValuePrefix?: boolean;
    /** When true, the secondary value unit is shown before the value (prefix). Default: false (suffix) */
    secondaryValuePrefix?: boolean;
    /** Accessible label for the SVG, read by screen readers. Default: 'Sankey diagram' */
    ariaLabel?: string;
    /**
     * Override or extend the style applied to inner elements.
     * Keys correspond to the `BluiSankeyDiagram-*` CSS classes.
     * @see {@link SankeyDiagramClasses}
     */
    classes?: Partial<import('./SankeyDiagramClasses').SankeyDiagramClasses>;
};

/**
 * Internal — a node after layout computation.
 * Exported so that custom shape overrides can be typed correctly,
 * following the same convention as ThresholdBarShapeProps in BarChart.
 */
export type LayoutNode = {
    id: string;
    label: string;
    color: string;
    column: number;
    x: number;
    y: number;
    width: number;
    height: number;
    /** Total flow value for this node (sum of incoming, or outgoing for source nodes) */
    value: number;
    /** Sum of secondaryValue from all incoming flows (or outgoing for source nodes) */
    secondaryValue?: number;
    /** Tracks the next outgoing-flow attachment Y (incremented as flows are placed) */
    outY: number;
    /** Tracks the next incoming-flow attachment Y (incremented as flows are placed) */
    inY: number;
};

/**
 * Internal — a flow after layout computation.
 * Exported following the same convention as BarChart internal shape types.
 */
export type LayoutFlow = {
    source: LayoutNode;
    target: LayoutNode;
    value: number;
    secondaryValue?: number;
    /** Visual thickness of the flow band in pixels */
    thickness: number;
    /** Y midpoint where the flow band leaves the source node's right edge */
    sy: number;
    /** Y midpoint where the flow band enters the target node's left edge */
    ty: number;
};

export type SankeyTooltipProps = {
    /** The hovered node (null when hovering a flow) */
    hoveredNode: LayoutNode | null;
    /** The hovered flow (null when hovering a node) */
    hoveredFlow: LayoutFlow | null;
    /** X pixel position for the tooltip (mouse X) */
    x: number;
    /** Y pixel position for the tooltip (mouse Y) */
    y: number;
    primaryValueLabel?: string;
    primaryValueUnit?: string;
    secondaryValueLabel?: string;
    secondaryValueUnit?: string;
    primaryValueUnitType?: 'prefix' | 'suffix';
    secondaryValueUnitType?: 'prefix' | 'suffix';
    /** Extra CSS class applied to the tooltip container */
    className?: string;
};

export type SankeyNodeShapeProps = {
    node: LayoutNode;
    showLabels: boolean;
    showNodeValues: boolean;
    primaryValueUnit?: string;
    primaryValueUnitType?: 'prefix' | 'suffix';
    nodeWidth: 16 | 20 | 24 | 28 | 32 | 36 | 40;
    labelColor: string;
    fontFamily: string;
    nodeOpacity: number;
    /** Extra CSS class applied to the node `<g>` element */
    className?: string;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
};

export type SankeyFlowShapeProps = {
    flow: LayoutFlow;
    gradientId: string;
    groupOpacity: number;
    /** Extra CSS class applied to the flow `<g>` element */
    className?: string;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
};

export type SankeyDiagramInnerProps = {
    /** Passed automatically by ResponsiveContainer */
    width?: number;
    /** Passed automatically by ResponsiveContainer */
    height?: number;
    nodes: SankeyNode[];
    flow: SankeyFlow[];
    showLabels: boolean;
    showNodeValues: boolean;
    tooltip: boolean;
    flowOpacity: number;
    nodeWidth: 16 | 20 | 24 | 28 | 32 | 36 | 40;
    nodePadding: number;
    colorPalette: readonly string[];
    levelColors?: string[];
    primaryValueLabel?: string;
    primaryValueUnit?: string;
    secondaryValueLabel?: string;
    secondaryValueUnit?: string;
    primaryValueUnitType?: 'prefix' | 'suffix';
    secondaryValueUnitType?: 'prefix' | 'suffix';
    margin: { top: number; right: number; bottom: number; left: number };
    labelColor: string;
    fontFamily: string;
    ariaLabel?: string;
    classes?: Partial<import('./SankeyDiagramClasses').SankeyDiagramClasses>;
};
