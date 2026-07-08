import React, { useMemo, useState, useCallback, useEffect, useRef, useId } from 'react';
import { Box, useTheme } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import {
    SankeyDiagramProps,
    SankeyNode,
    SankeyLink,
    LayoutNode,
    LayoutLink,
    SankeyNodeShapeProps,
    SankeyLinkShapeProps,
    SankeyTooltipProps,
    SankeyDiagramInnerProps,
} from './types';
import { dataVisLightColors, dataVisDarkColors } from '../../tokens';

/**
 * Assigns each node to a column using longest-path BFS from source nodes.
 * Source nodes (no incoming links) start at column 0.
 * A guard on the iteration count prevents infinite loops for cyclic data.
 */
const computeNodeColumns = (nodes: SankeyNode[], links: SankeyLink[]): Map<string, number> => {
    const columnMap = new Map<string, number>();
    nodes.forEach((n) => columnMap.set(n.id, 0));

    let changed = true;
    let iterations = 0;
    const maxIterations = nodes.length * links.length + 1;

    while (changed && iterations < maxIterations) {
        changed = false;
        iterations++;
        links.forEach((link) => {
            const srcCol = columnMap.get(link.source) ?? 0;
            const tgtCol = columnMap.get(link.target) ?? 0;
            if (tgtCol <= srcCol) {
                columnMap.set(link.target, srcCol + 1);
                changed = true;
            }
        });
    }

    return columnMap;
};

/**
 * Computes the flow value for each node:
 * - Target nodes  → sum of all incoming link values.
 * - Source nodes (no incoming links) → sum of all outgoing link values.
 */
const computeNodeValues = (nodes: SankeyNode[], links: SankeyLink[]): Map<string, number> => {
    const valueMap = new Map<string, number>();
    nodes.forEach((n) => valueMap.set(n.id, 0));

    const hasIncoming = new Set<string>();
    links.forEach((link) => hasIncoming.add(link.target));

    links.forEach((link) => {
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
 *      exactly equals the combined thickness of all its attached links — no
 *      "empty bar" overhang when all flow is distributed.
 *   3. Sizes every node height as  value × globalScale.
 *   4. Sizes every link thickness as  value × globalScale.
 *   5. Places link attachment points (ports) sequentially on each node.
 */
const computeSankeyLayout = (
    nodes: SankeyNode[],
    links: SankeyLink[],
    innerWidth: number,
    innerHeight: number,
    nodeWidth: number,
    nodePadding: number,
    colorPalette: readonly string[],
    levelColors?: string[]
): { processedNodes: LayoutNode[]; processedLinks: LayoutLink[] } => {
    if (nodes.length === 0 || innerWidth <= 0 || innerHeight <= 0) {
        return { processedNodes: [], processedLinks: [] };
    }

    const columnMap = computeNodeColumns(nodes, links);
    const valueMap = computeNodeValues(nodes, links);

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
    // ensures nodeHeight === sum-of-attached-link-thicknesses for every node.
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

    // Build LayoutLink objects — thickness = value × globalScale, consistent
    // with the node heights on both ends so links fill the bars exactly.
    const hasIncomingLinks = new Set<string>(links.map((l) => l.target));
    const processedLinks: LayoutLink[] = [];
    links.forEach((link) => {
        const sourceNode = processedNodes.find((n) => n.id === link.source);
        const targetNode = processedNodes.find((n) => n.id === link.target);
        if (!sourceNode || !targetNode) return;

        const thickness = Math.max(1, link.value * globalScale);
        const sy = sourceNode.outY + thickness / 2;
        const ty = targetNode.inY + thickness / 2;

        sourceNode.outY += thickness;
        targetNode.inY += thickness;

        processedLinks.push({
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
            if (!hasIncomingLinks.has(link.source)) {
                sourceNode.secondaryValue = (sourceNode.secondaryValue ?? 0) + link.secondaryValue;
            }
        }
    });

    return { processedNodes, processedLinks };
};

// ---------------------------------------------------------------------------
// Tooltip
// ---------------------------------------------------------------------------

const SankeyTooltip = ({
    hoveredNode,
    hoveredLink,
    x,
    y,
    primaryValueLabel = '',
    primaryValueUnit = '',
    secondaryValueLabel = '',
    secondaryValueUnit = '',
    primaryValueUnitType = 'suffix',
    secondaryValueUnitType = 'suffix',
}: SankeyTooltipProps): JSX.Element | null => {
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDark = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const fontFamily = theme.typography.fontFamily ?? 'Open Sans';

    if (!hoveredNode && !hoveredLink) return null;

    const boxShadow = isDark
        ? '0 0 2px 0 rgba(0,0,0,0.48), 0 8px 16px 0 rgba(0,0,0,0.48)'
        : '0 0 2px 0 rgba(0,0,0,0.12), 0 8px 16px 0 rgba(0,0,0,0.12)';

    const OFFSET = 12;
    const TOOLTIP_WIDTH = 300;
    const TOOLTIP_HEIGHT_EST = 150;

    const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : Infinity;
    const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : Infinity;

    const safeLeft = x + OFFSET + TOOLTIP_WIDTH > viewportWidth ? x - OFFSET - TOOLTIP_WIDTH : x + OFFSET;
    const safeTop = y + OFFSET + TOOLTIP_HEIGHT_EST > viewportHeight ? y - OFFSET - TOOLTIP_HEIGHT_EST : y + OFFSET;

    const unitSpanSx = {
        fontFamily,
        fontWeight: 300,
        fontSize: '16px',
        lineHeight: '100%',
        letterSpacing: 0,
        color: (theme.vars ?? theme).palette.text.primary,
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
                        color: (theme.vars ?? theme).palette.text.primary,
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
                            color: (theme.vars ?? theme).palette.text.primary,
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
    } else if (hoveredLink) {
        heading = `${hoveredLink.source.label} to ${hoveredLink.target.label}`;
        primaryValue = hoveredLink.value;
        secondaryValue = hoveredLink.secondaryValue;
    }

    return (
        <Box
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
                background: (theme.vars ?? theme).palette.background.paper,
                border: `1px solid rgba(77, 92, 106, 0.12)`,
                boxShadow,
                borderRadius: '8px',
                fontFamily,
                minWidth: '180px',
                width: '300px',
            }}
        >
            <Box
                sx={{
                    fontFamily,
                    fontWeight: 600,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: 0,
                    color: (theme.vars ?? theme).palette.text.primary,
                }}
            >
                {heading}
            </Box>
            {renderRow(primaryValueLabel, primaryValue, primaryValueUnit, primaryValueUnitType)}
            {secondaryValue !== undefined &&
                secondaryValueLabel &&
                renderRow(secondaryValueLabel, secondaryValue, secondaryValueUnit, secondaryValueUnitType)}
        </Box>
    );
};

// Sub-components
// ---------------------------------------------------------------------------

const SankeyNodeShape = ({
    node,
    showLabels,
    showNodeValuesBelowLabel,
    primaryValueUnit = '',
    primaryValueUnitType = 'suffix',
    nodeWidth,
    labelColor,
    fontFamily,
    nodeOpacity,
    onMouseEnter,
    onMouseLeave,
}: SankeyNodeShapeProps): JSX.Element => (
    <g
        opacity={nodeOpacity}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{ cursor: 'pointer', transition: 'opacity 0.15s ease' }}
    >
        <rect x={node.x} y={node.y} width={node.width} height={node.height} fill={node.color} rx={0} ry={0} />
        {showLabels && (
            <>
                <text
                    x={node.x + nodeWidth + 8}
                    y={node.y + node.height / 2}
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
                {showNodeValuesBelowLabel && (
                    <text
                        x={node.x + nodeWidth + 8}
                        y={node.y + node.height / 2 + 20}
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
            </>
        )}
    </g>
);

const SankeyLinkShape = ({
    link,
    gradientId,
    groupOpacity,
    onMouseEnter,
    onMouseLeave,
}: SankeyLinkShapeProps): JSX.Element => {
    const { source, target, sy, ty, thickness } = link;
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
    links,
    showLabels,
    showNodeValuesBelowLabel,
    tooltip,
    linkOpacity,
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
}: SankeyDiagramInnerProps): JSX.Element => {
    const innerWidth = Math.max(0, width - margin.left - margin.right);
    const innerHeight = Math.max(0, height - margin.top - margin.bottom);

    const { processedNodes, processedLinks } = useMemo(
        () =>
            computeSankeyLayout(
                nodes,
                links,
                innerWidth,
                innerHeight,
                nodeWidth,
                nodePadding,
                colorPalette,
                levelColors
            ),
        [nodes, links, innerWidth, innerHeight, nodeWidth, nodePadding, colorPalette, levelColors]
    );

    const instanceId = useId();
    const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
    const [hoveredLinkIndex, setHoveredLinkIndex] = useState<number | null>(null);
    const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

    const DIM = 0.2;
    const isInteracting = hoveredNodeId !== null || hoveredLinkIndex !== null;

    // Pre-compute the set of neighbour IDs so getNodeOpacity is O(1) per node rather than O(links)
    const neighborSet = useMemo(() => {
        if (hoveredNodeId === null) return null;
        const set = new Set<string>();
        processedLinks.forEach((l) => {
            if (l.source.id === hoveredNodeId || l.target.id === hoveredNodeId) {
                set.add(l.source.id);
                set.add(l.target.id);
            }
        });
        return set;
    }, [hoveredNodeId, processedLinks]);

    const getNodeOpacity = (nodeId: string): number => {
        if (!isInteracting) return 1;
        if (hoveredNodeId !== null) return neighborSet?.has(nodeId) ? 1 : DIM;
        // hovering a link
        const link = hoveredLinkIndex !== null ? processedLinks[hoveredLinkIndex] : undefined;
        return link && (link.source.id === nodeId || link.target.id === nodeId) ? 1 : DIM;
    };

    const getLinkGroupOpacity = (index: number): number => {
        if (!isInteracting) return 1;
        if (hoveredNodeId !== null) {
            const link = processedLinks[index];
            return link && (link.source.id === hoveredNodeId || link.target.id === hoveredNodeId) ? 1 : DIM;
        }
        return index === hoveredLinkIndex ? 1 : DIM;
    };

    const handleMouseLeave = useCallback((): void => {
        setHoveredNodeId(null);
        setHoveredLinkIndex(null);
    }, []);

    const handleMouseMove = useCallback((e: React.MouseEvent): void => {
        setMousePos({ x: e.clientX, y: e.clientY });
    }, []);

    const hoveredNode = hoveredNodeId ? (processedNodes.find((n) => n.id === hoveredNodeId) ?? null) : null;
    const hoveredLink = hoveredLinkIndex !== null ? (processedLinks[hoveredLinkIndex] ?? null) : null;

    if (nodes.length === 0) {
        return (
            <svg width={width} height={height} role="img" aria-label={ariaLabel}>
                <text
                    x={width / 2}
                    y={height / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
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
                        {processedLinks.map((link, index) => {
                            const gId = `sankey-link-grad-${instanceId}-${link.source.id}-${link.target.id}-${index}`;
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
                                    <stop offset="0%" stopColor={link.source.color} stopOpacity={linkOpacity} />
                                    <stop offset="100%" stopColor={link.target.color} stopOpacity={linkOpacity} />
                                </linearGradient>
                            );
                        })}
                    </defs>
                    {/* Links are rendered first so nodes appear on top */}
                    {processedLinks.map((link, index) => {
                        const gId = `sankey-link-grad-${instanceId}-${link.source.id}-${link.target.id}-${index}`;
                        return (
                            <SankeyLinkShape
                                key={`link-${link.source.id}-${link.target.id}-${index}`}
                                link={link}
                                gradientId={gId}
                                groupOpacity={getLinkGroupOpacity(index)}
                                onMouseEnter={() => setHoveredLinkIndex(index)}
                                onMouseLeave={handleMouseLeave}
                            />
                        );
                    })}
                    {processedNodes.map((node) => (
                        <SankeyNodeShape
                            key={node.id}
                            node={node}
                            showLabels={showLabels}
                            showNodeValuesBelowLabel={showNodeValuesBelowLabel}
                            primaryValueUnit={primaryValueUnit}
                            primaryValueUnitType={primaryValueUnitType}
                            nodeWidth={nodeWidth}
                            labelColor={labelColor}
                            fontFamily={fontFamily}
                            nodeOpacity={getNodeOpacity(node.id)}
                            onMouseEnter={() => setHoveredNodeId(node.id)}
                            onMouseLeave={handleMouseLeave}
                        />
                    ))}
                </g>
            </svg>
            {tooltip && (
                <SankeyTooltip
                    hoveredNode={hoveredNode}
                    hoveredLink={hoveredLink}
                    x={mousePos.x}
                    y={mousePos.y}
                    primaryValueLabel={primaryValueLabel}
                    primaryValueUnit={primaryValueUnit}
                    secondaryValueLabel={secondaryValueLabel}
                    secondaryValueUnit={secondaryValueUnit}
                    primaryValueUnitType={primaryValueUnitType}
                    secondaryValueUnitType={secondaryValueUnitType}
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
        links,
        height = 520,
        width = 960,
        showLabels = true,
        showNodeValuesBelowLabel = false,
        tooltip = true,
        linkOpacity = 0.15,
        nodeWidth = 24,
        nodePadding = 20,
        levelColors,
        ariaLabel = 'Sankey diagram',
        primaryValueLabel = '',
        primaryValueUnit = '',
        secondaryValueLabel = '',
        secondaryValueUnit = '',
        primaryValueUnitType = 'suffix' as const,
        secondaryValueUnitType = 'suffix' as const,
    } = props;

    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;
    // Clamp props to valid ranges at runtime to guard against JS callers passing invalid values
    const clampedLinkOpacity = Math.min(0.3, Math.max(0.1, linkOpacity));
    const clampedNodePadding = Math.min(40, Math.max(4, nodePadding));
    const VALID_NODE_WIDTHS = [16, 20, 24, 28, 32, 36, 40] as const;
    const clampedNodeWidth = VALID_NODE_WIDTHS.reduce((prev, curr) =>
        Math.abs(curr - nodeWidth) < Math.abs(prev - nodeWidth) ? curr : prev
    );
    // If the user doesn't supply levelColors, default to the palette so the
    // color logic is always expressed through a single levelColors array.
    const resolvedLevelColors = levelColors ?? [...colorPalette];
    const labelColor = (theme.vars ?? theme).palette.text.primary;
    const fontFamily = theme.typography.fontFamily ?? 'Open Sans';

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
        <Box data-testid="sankey-diagram">
            <Box ref={containerRef} sx={{ maxWidth: width }}>
                <SankeyDiagramInner
                    width={measuredWidth}
                    height={height}
                    nodes={nodes}
                    links={links}
                    showLabels={showLabels}
                    showNodeValuesBelowLabel={showNodeValuesBelowLabel}
                    tooltip={tooltip}
                    linkOpacity={clampedLinkOpacity}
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
                />
            </Box>
        </Box>
    );
};
