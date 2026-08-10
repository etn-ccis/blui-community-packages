import React, { useMemo, useState, useCallback, useEffect, useRef, useId } from 'react';
import ReactDOM from 'react-dom';
import { Box, useTheme, unstable_composeClasses as composeClasses, ThemeProvider } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import {
    SankeyDiagramProps,
    SankeyNode,
    SankeyFlow,
    LayoutNode,
    LayoutFlow,
    SankeyNodeShapeProps,
    SankeyFlowShapeProps,
    SankeyTooltipProps,
    SankeyDiagramInnerProps,
} from './types';
import { dataVisLightColors, dataVisDarkColors, chartMotion } from '../../tokens';
import { getSankeyDiagramUtilityClass, type SankeyDiagramClasses } from './SankeyDiagramClasses';

type OwnerState = { classes?: Partial<SankeyDiagramClasses> };

const useUtilityClasses = (ownerState: OwnerState): SankeyDiagramClasses => {
    const { classes } = ownerState;
    const slots = {
        root: ['root'],
        node: ['node'],
        flow: ['flow'],
        tooltip: ['tooltip'],
        emptyState: ['emptyState'],
    };
    return composeClasses(slots, getSankeyDiagramUtilityClass, classes) as SankeyDiagramClasses;
};

/**
 * Assigns each node to a column using longest-path BFS from source nodes.
 * Source nodes (no incoming flows) start at column 0.
 * A guard on the iteration count prevents infinite loops for cyclic data.
 */
const computeNodeColumns = (nodes: SankeyNode[], flows: SankeyFlow[]): Map<string, number> => {
    const columnMap = new Map<string, number>();
    nodes.forEach((n) => columnMap.set(n.id, 0));

    let changed = true;
    let iterations = 0;
    const maxIterations = nodes.length * flows.length + 1;

    while (changed && iterations < maxIterations) {
        changed = false;
        iterations++;
        flows.forEach((link) => {
            const srcCol = columnMap.get(link.source) ?? 0;
            const tgtCol = columnMap.get(link.target) ?? 0;
            if (tgtCol <= srcCol) {
                columnMap.set(link.target, srcCol + 1);
                changed = true;
            }
        });
    }

    if (changed) {
        // The iteration guard fired — cyclic flow data detected. Column placement is approximate.
        console.warn(
            '[SankeyDiagram] Cyclic flow data detected. The diagram may not render correctly. ' +
                'Sankey diagrams require a directed acyclic graph (DAG).'
        );
    }

    return columnMap;
};

/**
 * Computes the flow value for each node:
 * - Target nodes  → sum of all incoming flow values.
 * - Source nodes (no incoming flows) → sum of all outgoing flow values.
 */
const computeNodeValues = (nodes: SankeyNode[], flows: SankeyFlow[]): Map<string, number> => {
    const valueMap = new Map<string, number>();
    nodes.forEach((n) => valueMap.set(n.id, 0));

    const hasIncoming = new Set<string>();
    flows.forEach((link) => hasIncoming.add(link.target));

    flows.forEach((link) => {
        // Accumulate incoming value at the target
        valueMap.set(link.target, (valueMap.get(link.target) ?? 0) + link.value);
        // Accumulate outgoing value at a source node (no incoming)
        if (!hasIncoming.has(link.source)) {
            valueMap.set(link.source, (valueMap.get(link.source) ?? 0) + link.value);
        }
    });

    return valueMap;
};

/**
 * Computes the full layout for the Sankey diagram:
 *   1. Assigns column positions via longest-path BFS.
 *   2. Derives a single global scale (px / flow-unit) from the most-constrained
 *      column (the one with the most nodes and therefore the most padding).
 *      Using one scale across all columns guarantees that a node's bar height
 *      exactly equals the combined thickness of all its attached flows — no
 *      "empty bar" overhang when all flow is distributed.
 *   3. Sizes every node height as  value × globalScale.
 *   4. Sizes every flow thickness as  value × globalScale.
 *   5. Places flow attachment points (ports) sequentially on each node.
 */
const computeSankeyLayout = (
    nodes: SankeyNode[],
    flows: SankeyFlow[],
    innerWidth: number,
    innerHeight: number,
    nodeWidth: number,
    nodePadding: number,
    colorPalette: readonly string[],
    levelColors?: string[]
): { processedNodes: LayoutNode[]; processedFlows: LayoutFlow[] } => {
    if (nodes.length === 0 || innerWidth <= 0 || innerHeight <= 0) {
        return { processedNodes: [], processedFlows: [] };
    }

    const columnMap = computeNodeColumns(nodes, flows);
    const valueMap = computeNodeValues(nodes, flows);

    const numColumns = Math.max(...Array.from(columnMap.values())) + 1;

    // Evenly distribute columns across the available width
    const columnX = (col: number): number =>
        numColumns === 1 ? 0 : (col / (numColumns - 1)) * (innerWidth - nodeWidth);

    // Group nodes by column in original order
    const columnNodes = new Map<number, SankeyNode[]>();
    nodes.forEach((n) => {
        const col = columnMap.get(n.id) ?? 0;
        const colList = columnNodes.get(col) ?? [];
        colList.push(n);
        columnNodes.set(col, colList);
    });

    // --- Global scale ---
    // For each column compute: availableHeight / columnTotal (px per flow-unit).
    // The most-constrained column (smallest ratio) dictates the global scale so
    // that no column overflows innerHeight. Using this single scale everywhere
    // ensures nodeHeight === sum-of-attached-flow-thicknesses for every node.
    let globalScale = Infinity;
    columnNodes.forEach((colNodes) => {
        const colTotal = colNodes.reduce((sum, n) => sum + Math.max(1, valueMap.get(n.id) ?? 1), 0);
        const padding = nodePadding * Math.max(0, colNodes.length - 1);
        const available = Math.max(1, innerHeight - padding);
        const scale = available / colTotal;
        if (scale < globalScale) globalScale = scale;
    });
    if (!isFinite(globalScale) || globalScale <= 0) globalScale = 1;

    // Build LayoutNode objects using the global scale
    const processedNodes: LayoutNode[] = [];

    columnNodes.forEach((colNodes, col) => {
        // Default color = palette slot keyed by column, so every node in the
        // same level shares one color. levelColors[col] overrides the palette,
        // and a per-node color prop overrides everything.
        // levelColors is always populated (defaults to palette in main export).
        // Wrap around with modulo so diagrams with more columns than entries
        // cycle back to the first color rather than falling back to undefined.
        const levelDefaultColor =
            levelColors && levelColors.length > 0
                ? levelColors[col % levelColors.length]
                : colorPalette[col % colorPalette.length];

        let yOffset = 0;
        colNodes.forEach((n) => {
            const value = Math.max(1, valueMap.get(n.id) ?? 1);
            const nodeHeight = Math.max(1, value * globalScale);
            const resolvedColor = n.color ?? levelDefaultColor;

            processedNodes.push({
                id: n.id,
                label: n.label ?? n.id,
                color: resolvedColor,
                column: col,
                x: columnX(col),
                y: yOffset,
                width: nodeWidth,
                height: nodeHeight,
                value,
                outY: yOffset,
                inY: yOffset,
            });

            yOffset += nodeHeight + nodePadding;
        });
    });

    // Build LayoutFlow objects — thickness = value × globalScale, consistent
    // with the node heights on both ends so flows fill the bars exactly.
    const hasIncomingFlows = new Set<string>(flows.map((l) => l.target));
    const processedFlows: LayoutFlow[] = [];
    flows.forEach((link) => {
        const sourceNode = processedNodes.find((n) => n.id === link.source);
        const targetNode = processedNodes.find((n) => n.id === link.target);
        if (!sourceNode || !targetNode) {
            console.warn(
                `[SankeyDiagram] Flow references unknown node id(s): ` +
                    `source="${link.source}" target="${link.target}". This flow will be skipped.`
            );
            return;
        }

        const thickness = Math.max(1, link.value * globalScale);
        const sy = sourceNode.outY + thickness / 2;
        const ty = targetNode.inY + thickness / 2;

        sourceNode.outY += thickness;
        targetNode.inY += thickness;

        processedFlows.push({
            source: sourceNode,
            target: targetNode,
            value: link.value,
            secondaryValue: link.secondaryValue,
            thickness,
            sy,
            ty,
        });

        // Accumulate secondaryValue on nodes (mirrors how `value` is computed)
        if (link.secondaryValue !== undefined) {
            targetNode.secondaryValue = (targetNode.secondaryValue ?? 0) + link.secondaryValue;
            if (!hasIncomingFlows.has(link.source)) {
                sourceNode.secondaryValue = (sourceNode.secondaryValue ?? 0) + link.secondaryValue;
            }
        }
    });

    return { processedNodes, processedFlows };
};

// ---------------------------------------------------------------------------
// Tooltip
// ---------------------------------------------------------------------------

const SankeyTooltip = ({
    hoveredNode,
    hoveredFlow,
    x,
    y,
    primaryValueLabel = '',
    primaryValueUnit = '',
    secondaryValueLabel = '',
    secondaryValueUnit = '',
    primaryValueUnitType = 'suffix',
    secondaryValueUnitType = 'suffix',
    className,
    tooltipContent,
}: SankeyTooltipProps): JSX.Element | null => {
    const base = useTheme();
    const theme = base;
    const isDark = base.palette.mode === 'dark';
    const fontFamily = theme.typography.fontFamily ?? 'Open Sans';

    if (!hoveredNode && !hoveredFlow) return null;

    const OFFSET = 12;
    const TOOLTIP_WIDTH = 300;
    const TOOLTIP_HEIGHT_EST = 150;

    const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : Infinity;
    const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : Infinity;

    const safeLeft = x + OFFSET + TOOLTIP_WIDTH > viewportWidth ? x - OFFSET - TOOLTIP_WIDTH : x + OFFSET;
    const safeTop = y + OFFSET + TOOLTIP_HEIGHT_EST > viewportHeight ? y - OFFSET - TOOLTIP_HEIGHT_EST : y + OFFSET;

    // Build the context for the render prop (includes computed safe position)
    const context: import('./types').SankeyTooltipContext = hoveredNode
        ? { type: 'node', node: hoveredNode, position: { left: safeLeft, top: safeTop } }
        : { type: 'flow', flow: hoveredFlow!, position: { left: safeLeft, top: safeTop } };

    // When the adopter supplies tooltipContent they own the full rendering —
    // no wrapper is applied, giving them complete control over dimensions and style.
    if (tooltipContent) {
        // Cast to any to bridge the dual @types/react version present in the monorepo
        // (package-local React 19 vs root workspace React).
        return <>{ReactDOM.createPortal(tooltipContent(context) as any, document.body)}</>;
    }

    const boxShadow = isDark
        ? '0 0 2px 0 rgba(0,0,0,0.48), 0 8px 16px 0 rgba(0,0,0,0.48)'
        : '0 0 2px 0 rgba(0,0,0,0.12), 0 8px 16px 0 rgba(0,0,0,0.12)';

    const unitSpanSx = {
        fontFamily,
        fontWeight: 300,
        fontSize: '16px',
        lineHeight: '100%',
        letterSpacing: 0,
        color: 'text.primary',
    };
    const renderRow = (
        label: string,
        value: number,
        unit: string,
        unitType: 'prefix' | 'suffix' = 'suffix'
    ): JSX.Element => {
        const unitEl = unit ? (
            <Box component="span" sx={unitSpanSx}>
                {unit}
            </Box>
        ) : null;
        return (
            <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box
                    sx={{
                        fontFamily,
                        fontWeight: 400,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: 0,
                        color: 'text.primary',
                    }}
                >
                    {label}
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'baseline', gap: '4px' }}>
                    {unitType === 'prefix' && unitEl}
                    <Box
                        component="span"
                        sx={{
                            fontFamily,
                            fontWeight: 600,
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: 0,
                            color: 'text.primary',
                        }}
                    >
                        {value.toLocaleString()}
                    </Box>
                    {unitType === 'suffix' && unitEl}
                </Box>
            </Box>
        );
    };

    let heading = '';
    let primaryValue = 0;
    let secondaryValue: number | undefined;

    if (hoveredNode) {
        heading = hoveredNode.label;
        primaryValue = hoveredNode.value;
        secondaryValue = hoveredNode.secondaryValue;
    } else if (hoveredFlow) {
        heading = `${hoveredFlow.source.label} to ${hoveredFlow.target.label}`;
        primaryValue = hoveredFlow.value;
        secondaryValue = hoveredFlow.secondaryValue;
    }

    return (
        <>
            {ReactDOM.createPortal(
                // Re-provide the current theme for the portal content so `sx` palette tokens
                // (e.g. "text.primary", "background.paper") resolve against the active theme.
                <ThemeProvider theme={base}>
                    <Box
                        className={className}
                        sx={{
                            position: 'fixed',
                            left: safeLeft,
                            top: safeTop,
                            pointerEvents: 'none',
                            zIndex: 9999,
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '16px 24px',
                            gap: '12px',
                            bgcolor: 'background.paper',
                            border: `1px solid rgba(77, 92, 106, 0.12)`,
                            boxShadow,
                            borderRadius: '8px',
                            fontFamily,
                            minWidth: '180px',
                            width: '300px',
                        }}
                    >
                        <>
                            <Box
                                sx={{
                                    fontFamily,
                                    fontWeight: 600,
                                    fontSize: '16px',
                                    lineHeight: '100%',
                                    letterSpacing: 0,
                                    color: 'text.primary',
                                }}
                            >
                                {heading}
                            </Box>
                            {renderRow(primaryValueLabel, primaryValue, primaryValueUnit, primaryValueUnitType)}
                            {secondaryValue !== undefined &&
                                secondaryValueLabel &&
                                renderRow(
                                    secondaryValueLabel,
                                    secondaryValue,
                                    secondaryValueUnit,
                                    secondaryValueUnitType
                                )}
                        </>
                    </Box>
                </ThemeProvider>,
                document.body
            )}
        </>
    );
};

// Sub-components
// ---------------------------------------------------------------------------

const SankeyNodeShape = ({
    node,
    showLabels,
    showNodeValues,
    primaryValueUnit = '',
    primaryValueUnitType = 'suffix',
    nodeWidth,
    labelColor,
    fontFamily,
    nodeOpacity,
    className,
    onMouseEnter,
    onMouseLeave,
    labelStyle,
}: SankeyNodeShapeProps & { labelStyle?: React.CSSProperties }): JSX.Element => (
    <g
        className={className}
        opacity={nodeOpacity}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{ cursor: 'pointer', transition: 'opacity 0.15s ease' }}
    >
        <rect x={node.x} y={node.y} width={node.width} height={node.height} fill={node.color} rx={0} ry={0} />
        {showLabels && (
            <g style={labelStyle}>
                <text
                    x={node.x + nodeWidth + 8}
                    y={node.y + node.height / 2 + (showNodeValues ? -10 : 0)}
                    dominantBaseline="middle"
                    style={{
                        fontFamily,
                        fontWeight: 400,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: 0,
                        fill: labelColor,
                        userSelect: 'none',
                    }}
                >
                    {node.label}
                </text>
                {showNodeValues && (
                    <text
                        x={node.x + nodeWidth + 8}
                        y={node.y + node.height / 2 + 10}
                        dominantBaseline="middle"
                        style={{
                            fontFamily,
                            fontSize: '16px',
                            fill: labelColor,
                            userSelect: 'none',
                            lineHeight: '100%',
                            letterSpacing: 0,
                        }}
                    >
                        {primaryValueUnitType === 'prefix' && primaryValueUnit && (
                            <tspan
                                style={{
                                    fontFamily,
                                    fontWeight: 300,
                                    fontSize: '16px',
                                    lineHeight: '100%',
                                    letterSpacing: 0,
                                }}
                            >
                                {`${primaryValueUnit} `}
                            </tspan>
                        )}
                        <tspan
                            style={{
                                fontFamily,
                                fontWeight: 600,
                                fontSize: '16px',
                                lineHeight: '100%',
                                letterSpacing: 0,
                            }}
                        >
                            {node.value.toLocaleString()}
                        </tspan>
                        {primaryValueUnitType === 'suffix' && primaryValueUnit && (
                            <tspan
                                style={{
                                    fontFamily,
                                    fontWeight: 300,
                                    fontSize: '16px',
                                    lineHeight: '100%',
                                    letterSpacing: 0,
                                }}
                            >
                                {` ${primaryValueUnit}`}
                            </tspan>
                        )}
                    </text>
                )}
            </g>
        )}
    </g>
);

const SankeyFlowShape = ({
    flow,
    gradientId,
    groupOpacity,
    className,
    onMouseEnter,
    onMouseLeave,
}: SankeyFlowShapeProps): JSX.Element => {
    const { source, target, sy, ty, thickness } = flow;
    const x0 = source.x + source.width;
    const x1 = target.x;
    const cpX = (x0 + x1) / 2;

    const d = [
        `M ${x0},${sy - thickness / 2}`,
        `C ${cpX},${sy - thickness / 2} ${cpX},${ty - thickness / 2} ${x1},${ty - thickness / 2}`,
        `L ${x1},${ty + thickness / 2}`,
        `C ${cpX},${ty + thickness / 2} ${cpX},${sy + thickness / 2} ${x0},${sy + thickness / 2}`,
        'Z',
    ].join(' ');

    return (
        <g
            className={className}
            opacity={groupOpacity}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            style={{ transition: 'opacity 0.15s ease' }}
        >
            <path d={d} fill={`url(#${gradientId})`} stroke="none" style={{ cursor: 'pointer' }} />
        </g>
    );
};

/**
 * Inner SVG component.
 * Receives the measured `width` and `height` from the parent `SankeyDiagram`.
 */
const SankeyDiagramInner = ({
    width = 600,
    height = 400,
    nodes,
    flow,
    showLabels,
    showNodeValues,
    tooltip,
    flowOpacity,
    nodeWidth,
    nodePadding,
    colorPalette,
    levelColors,
    primaryValueLabel,
    primaryValueUnit,
    secondaryValueLabel,
    secondaryValueUnit,
    primaryValueUnitType,
    secondaryValueUnitType,
    margin,
    labelColor,
    fontFamily,
    ariaLabel = 'Sankey diagram',
    classes: classesProp,
    tooltipContent,
    emptyStateContent,
}: SankeyDiagramInnerProps): JSX.Element => {
    const composedClasses = useUtilityClasses({ classes: classesProp });
    const innerWidth = Math.max(0, width - margin.left - margin.right);
    const innerHeight = Math.max(0, height - margin.top - margin.bottom);

    const { processedNodes, processedFlows } = useMemo(
        () =>
            computeSankeyLayout(
                nodes,
                flow,
                innerWidth,
                innerHeight,
                nodeWidth,
                nodePadding,
                colorPalette,
                levelColors
            ),
        [nodes, flow, innerWidth, innerHeight, nodeWidth, nodePadding, colorPalette, levelColors]
    );

    const instanceId = useId();
    const [mounted, setMounted] = useState(false);
    const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
    const [hoveredFlowIndex, setHoveredFlowIndex] = useState<number | null>(null);
    const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

    useEffect(() => { setMounted(true); }, []);

    const DIM = 0.2;
    const isInteracting = hoveredNodeId !== null || hoveredFlowIndex !== null;

    // Pre-compute the set of neighbour IDs so getNodeOpacity is O(1) per node rather than O(flows)
    const neighborSet = useMemo(() => {
        if (hoveredNodeId === null) return null;
        const set = new Set<string>();
        processedFlows.forEach((l) => {
            if (l.source.id === hoveredNodeId || l.target.id === hoveredNodeId) {
                set.add(l.source.id);
                set.add(l.target.id);
            }
        });
        return set;
    }, [hoveredNodeId, processedFlows]);

    const getNodeOpacity = (nodeId: string): number => {
        if (!isInteracting) return 1;
        if (hoveredNodeId !== null) return neighborSet?.has(nodeId) ? 1 : DIM;
        // hovering a link
        const link = hoveredFlowIndex !== null ? processedFlows[hoveredFlowIndex] : undefined;
        return link && (link.source.id === nodeId || link.target.id === nodeId) ? 1 : DIM;
    };

    const getFlowGroupOpacity = (index: number): number => {
        if (!isInteracting) return 1;
        if (hoveredNodeId !== null) {
            const link = processedFlows[index];
            return link && (link.source.id === hoveredNodeId || link.target.id === hoveredNodeId) ? 1 : DIM;
        }
        return index === hoveredFlowIndex ? 1 : DIM;
    };

    const handleMouseLeave = useCallback((): void => {
        setHoveredNodeId(null);
        setHoveredFlowIndex(null);
    }, []);

    const handleMouseMove = useCallback((e: React.MouseEvent): void => {
        setMousePos({ x: e.clientX, y: e.clientY });
    }, []);

    const hoveredNode = hoveredNodeId ? (processedNodes.find((n) => n.id === hoveredNodeId) ?? null) : null;
    const hoveredFlow = hoveredFlowIndex !== null ? (processedFlows[hoveredFlowIndex] ?? null) : null;

    const numColumns = processedNodes.length > 0
        ? Math.max(...processedNodes.map((n) => n.column)) + 1
        : 1;
    const getEntryDelay = (col: number): number => (col / Math.max(1, numColumns - 1)) * chartMotion.duration.dataEntry;
    const labelDelay = chartMotion.duration.dataEntry;

    if (nodes.length === 0) {
        if (emptyStateContent) {
            return (
                <Box
                    className={composedClasses.emptyState}
                    sx={{ width, height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                    {emptyStateContent}
                </Box>
            );
        }
        return (
            <svg width={width} height={height} role="img" aria-label={ariaLabel}>
                <text
                    x={width / 2}
                    y={height / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className={composedClasses.emptyState}
                    style={{ fontFamily, fontSize: '14px', fill: labelColor, opacity: 0.5 }}
                >
                    No data to display
                </text>
            </svg>
        );
    }

    return (
        <>
            {/* overflow="visible" ensures labels in the last column are not clipped */}
            <svg
                width={width}
                height={height}
                overflow="visible"
                role="img"
                aria-label={ariaLabel}
                onMouseMove={handleMouseMove}
            >
                <g transform={`translate(${margin.left},${margin.top})`}>
                    {/* All gradient definitions hoisted into a single <defs> block */}
                    <defs>
                        {processedFlows.map((link, index) => {
                            const gId = `sankey-flow-grad-${instanceId}-${link.source.id}-${link.target.id}-${index}`;
                            const x0 = link.source.x + link.source.width;
                            const x1 = link.target.x;
                            return (
                                <linearGradient
                                    key={gId}
                                    id={gId}
                                    x1={x0}
                                    y1={0}
                                    x2={x1}
                                    y2={0}
                                    gradientUnits="userSpaceOnUse"
                                >
                                    <stop offset="0%" stopColor={link.source.color} stopOpacity={flowOpacity} />
                                    <stop offset="100%" stopColor={link.target.color} stopOpacity={flowOpacity} />
                                </linearGradient>
                            );
                        })}
                    </defs>
                    {/* Flows are rendered first so nodes appear on top */}
                    {processedFlows.map((link, index) => {
                        const gId = `sankey-flow-grad-${instanceId}-${link.source.id}-${link.target.id}-${index}`;
                        const flowCol = Math.min(link.source.column, link.target.column);
                        return (
                            <g
                                key={`flow-${link.source.id}-${link.target.id}-${index}`}
                                style={{
                                    opacity: mounted ? 1 : 0,
                                    transition: `opacity ${chartMotion.duration.dataEntry}ms ${chartMotion.easing.dataEntry} ${getEntryDelay(flowCol)}ms`,
                                }}
                            >
                                <SankeyFlowShape
                                    flow={link}
                                    gradientId={gId}
                                    groupOpacity={getFlowGroupOpacity(index)}
                                    className={composedClasses.flow}
                                    onMouseEnter={() => setHoveredFlowIndex(index)}
                                    onMouseLeave={handleMouseLeave}
                                />
                            </g>
                        );
                    })}
                    {processedNodes.map((node) => (
                        <g
                            key={node.id}
                            style={{
                                opacity: mounted ? 1 : 0,
                                transition: `opacity ${chartMotion.duration.dataEntry}ms ${chartMotion.easing.dataEntry} ${getEntryDelay(node.column)}ms`,
                            }}
                        >
                            <SankeyNodeShape
                                node={node}
                                showLabels={showLabels}
                                showNodeValues={showNodeValues}
                                primaryValueUnit={primaryValueUnit}
                                primaryValueUnitType={primaryValueUnitType}
                                nodeWidth={nodeWidth}
                                labelColor={labelColor}
                                fontFamily={fontFamily}
                                nodeOpacity={getNodeOpacity(node.id)}
                                className={composedClasses.node}
                                onMouseEnter={() => setHoveredNodeId(node.id)}
                                onMouseLeave={handleMouseLeave}
                                labelStyle={{
                                    opacity: mounted ? 1 : 0,
                                    transition: `opacity ${chartMotion.duration.labelEntry}ms ${chartMotion.easing.labelEntry} ${labelDelay}ms`,
                                }}
                            />
                        </g>
                    ))}
                </g>
            </svg>
            {tooltip && (
                <SankeyTooltip
                    hoveredNode={hoveredNode}
                    hoveredFlow={hoveredFlow}
                    x={mousePos.x}
                    y={mousePos.y}
                    primaryValueLabel={primaryValueLabel}
                    primaryValueUnit={primaryValueUnit}
                    secondaryValueLabel={secondaryValueLabel}
                    secondaryValueUnit={secondaryValueUnit}
                    primaryValueUnitType={primaryValueUnitType}
                    secondaryValueUnitType={secondaryValueUnitType}
                    className={composedClasses.tooltip}
                    tooltipContent={tooltipContent}
                />
            )}
        </>
    );
};

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export const SankeyDiagram: React.FC<SankeyDiagramProps> = (props) => {
    const {
        nodes,
        flow,
        height = 520,
        width = 960,
        showLabels = true,
        showNodeValues = false,
        tooltip = true,
        flowOpacity = 0.15,
        nodeWidth = 24,
        nodePadding = 20,
        levelColors,
        ariaLabel = 'Sankey diagram',
        primaryValueLabel = '',
        primaryValueUnit = '',
        secondaryValueLabel = '',
        secondaryValueUnit = '',
        primaryValuePrefix = false,
        secondaryValuePrefix = false,
        tooltipContent,
        emptyStateContent,
        classes,
    } = props;

    const composedClasses = useUtilityClasses({ classes });
    const base = useTheme();
    // On a CSS-variables theme, `base.palette` always reflects the light color scheme.
    // `base.vars.palette` exposes `var(--mui-palette-*)` references that resolve to the
    // active (light/dark) scheme in CSS/SVG — this is what makes the SVG label `fill`
    // follow the theme. `useColorScheme` reports the active mode so we can select the
    // correct data-vis color palette for the nodes/flows.
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;
    // Clamp props to valid ranges at runtime to guard against JS callers passing invalid values
    const clampedFlowOpacity = Math.min(0.3, Math.max(0.1, flowOpacity));
    if (flowOpacity < 0.1 || flowOpacity > 0.3) {
        console.warn(
            `[SankeyDiagram] flowOpacity=${flowOpacity} is outside the accepted range 0.10–0.30 and has been clamped to ${clampedFlowOpacity}.`
        );
    }
    const clampedNodePadding = Math.min(40, Math.max(4, nodePadding));
    // Floor to the nearest lower multiple of 4, then clamp to [16, 40].
    // e.g. 23 → 20, 17 → 16, 41 → 40, 15 → 16
    const clampedNodeWidth = Math.max(16, Math.min(40, Math.floor(nodeWidth / 4) * 4)) as
        16 | 20 | 24 | 28 | 32 | 36 | 40;
    // If the user doesn't supply levelColors, default to the palette so the
    // color logic is always expressed through a single levelColors array.
    const resolvedLevelColors = levelColors ?? [...colorPalette];
    const labelColor = theme.palette.text.primary;
    const fontFamily = theme.typography.fontFamily ?? 'Open Sans';
    // Convert boolean prefix flags to the internal 'prefix' | 'suffix' union
    const primaryValueUnitType = primaryValuePrefix ? ('prefix' as const) : ('suffix' as const);
    const secondaryValueUnitType = secondaryValuePrefix ? ('prefix' as const) : ('suffix' as const);

    // Extra right margin gives labels on the last column room to breathe
    const margin = { top: 18, right: showLabels ? 100 : 18, bottom: 18, left: 18 };

    // recharts 3's ResponsiveContainer no longer injects width/height into a custom
    // (non-recharts) child, so we measure the container ourselves and pass the
    // dimensions to the SVG directly. Starts at the `width` prop and clamps to the
    // observed container width so the diagram stays responsive.
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [measuredWidth, setMeasuredWidth] = useState<number>(width);

    useEffect(() => {
        const el = containerRef.current;
        const measure = (): void => {
            const observedWidth = el?.getBoundingClientRect().width ?? 0;
            setMeasuredWidth(observedWidth > 0 ? Math.min(width, observedWidth) : width);
        };
        measure();
        if (!el || typeof ResizeObserver === 'undefined') return undefined;
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return (): void => observer.disconnect();
    }, [width]);

    return (
        <Box className={composedClasses.root} data-testid="sankey-diagram">
            <Box ref={containerRef} sx={{ maxWidth: width }}>
                <SankeyDiagramInner
                    width={measuredWidth}
                    height={height}
                    nodes={nodes}
                    flow={flow}
                    showLabels={showLabels}
                    showNodeValues={showNodeValues}
                    tooltip={tooltip}
                    flowOpacity={clampedFlowOpacity}
                    nodeWidth={clampedNodeWidth}
                    nodePadding={clampedNodePadding}
                    colorPalette={colorPalette}
                    levelColors={resolvedLevelColors}
                    primaryValueLabel={primaryValueLabel}
                    primaryValueUnit={primaryValueUnit}
                    secondaryValueLabel={secondaryValueLabel}
                    secondaryValueUnit={secondaryValueUnit}
                    primaryValueUnitType={primaryValueUnitType}
                    secondaryValueUnitType={secondaryValueUnitType}
                    margin={margin}
                    labelColor={labelColor}
                    fontFamily={fontFamily}
                    ariaLabel={ariaLabel}
                    classes={classes}
                    tooltipContent={tooltipContent}
                    emptyStateContent={emptyStateContent}
                />
            </Box>
        </Box>
    );
};
