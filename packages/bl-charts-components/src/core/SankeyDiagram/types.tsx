/** A node (box) in the Sankey diagram. */
export type SankeyNode = {
    /** Unique identifier for the node */
    id: string;
    /** Display label shown next to the node. Defaults to the id when not provided */
    label?: string;
    /** Override the auto-assigned palette color for this node */
    color?: string;
};

/** A directional flow (link) between two nodes. */
export type SankeyLink = {
    /** ID of the source node */
    source: string;
    /** ID of the target node */
    target: string;
    /** Primary flow value — determines the visual thickness of the link */
    value: number;
    /** Optional secondary value shown in the tooltip (e.g. CO₂ footprint) */
    secondaryValue?: number;
};

export type SankeyDiagramProps = {
    /** Array of nodes to render */
    nodes: SankeyNode[];
    /** Array of links (flows) between nodes */
    links: SankeyLink[];
    /** Maximum height of the diagram in pixels. Default: 520 */
    height?: number;
    /** Maximum width of the diagram in pixels. Default: 960 */
    width?: number;
    /** Render text labels next to each node */
    showLabels?: boolean;
    /** Render each node's primary value below its label */
    showNodeValuesBelowLabel?: boolean;
    /** Fill opacity of link paths (0.10–0.30). Default: 0.15 */
    linkOpacity?: number;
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
    /** Whether the primary value unit is shown before or after the value. Default: 'suffix' */
    primaryValueUnitType?: 'prefix' | 'suffix';
    /** Whether the secondary value unit is shown before or after the value. Default: 'suffix' */
    secondaryValueUnitType?: 'prefix' | 'suffix';
    /** Accessible label for the SVG, read by screen readers. Default: 'Sankey diagram' */
    ariaLabel?: string;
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
    /** Sum of secondaryValue from all incoming links (or outgoing for source nodes) */
    secondaryValue?: number;
    /** Tracks the next outgoing-link attachment Y (incremented as links are placed) */
    outY: number;
    /** Tracks the next incoming-link attachment Y (incremented as links are placed) */
    inY: number;
};

/**
 * Internal — a link after layout computation.
 * Exported following the same convention as BarChart internal shape types.
 */
export type LayoutLink = {
    source: LayoutNode;
    target: LayoutNode;
    value: number;
    secondaryValue?: number;
    /** Visual thickness of the link band in pixels */
    thickness: number;
    /** Y midpoint where the link band leaves the source node's right edge */
    sy: number;
    /** Y midpoint where the link band enters the target node's left edge */
    ty: number;
};

export type SankeyTooltipProps = {
    /** The hovered node (null when hovering a link) */
    hoveredNode: LayoutNode | null;
    /** The hovered link (null when hovering a node) */
    hoveredLink: LayoutLink | null;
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
};

export type SankeyNodeShapeProps = {
    node: LayoutNode;
    showLabels: boolean;
    showNodeValuesBelowLabel: boolean;
    primaryValueUnit?: string;
    primaryValueUnitType?: 'prefix' | 'suffix';
    nodeWidth: 16 | 20 | 24 | 28 | 32 | 36 | 40;
    labelColor: string;
    fontFamily: string;
    nodeOpacity: number;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
};

export type SankeyLinkShapeProps = {
    link: LayoutLink;
    gradientId: string;
    groupOpacity: number;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
};

export type SankeyDiagramInnerProps = {
    /** Passed automatically by ResponsiveContainer */
    width?: number;
    /** Passed automatically by ResponsiveContainer */
    height?: number;
    nodes: SankeyNode[];
    links: SankeyLink[];
    showLabels: boolean;
    showNodeValuesBelowLabel: boolean;
    tooltip: boolean;
    linkOpacity: number;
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
};
