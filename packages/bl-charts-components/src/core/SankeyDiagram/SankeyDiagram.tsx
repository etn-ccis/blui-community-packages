import React, { useMemo, useState, useCallback, useEffect, useRef, useId } from 'react';
import { Box, useTheme } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import { SankeyDiagramProps, SankeyDiagramInnerProps } from './types';
import { dataVisLightColors, dataVisDarkColors, chartMotion } from '../../tokens';
import { useUtilityClasses, SankeyTooltip, SankeyNodeShape, SankeyFlowShape } from './SankeyDiagramSubComponents';
import { computeSankeyLayout } from './SankeyDiagramUtils';

// ---------------------------------------------------------------------------
// SankeyDiagramInner
// ---------------------------------------------------------------------------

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

    useEffect(() => {
        setMounted(true);
    }, []);

    const NODE_DIM = chartMotion.hover.node.unselectedOpacity;
    const FLOW_DIM = chartMotion.hover.flow.unselectedOpacity;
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
        if (hoveredNodeId !== null) return neighborSet?.has(nodeId) ? 1 : NODE_DIM;
        // hovering a link
        const link = hoveredFlowIndex !== null ? processedFlows[hoveredFlowIndex] : undefined;
        return link && (link.source.id === nodeId || link.target.id === nodeId) ? 1 : NODE_DIM;
    };

    const getFlowGroupOpacity = (index: number): number => {
        if (!isInteracting) return 1;
        if (hoveredNodeId !== null) {
            const link = processedFlows[index];
            return link && (link.source.id === hoveredNodeId || link.target.id === hoveredNodeId) ? 1 : FLOW_DIM;
        }
        return index === hoveredFlowIndex ? 1 : FLOW_DIM;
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

    const numColumns = processedNodes.length > 0 ? Math.max(...processedNodes.map((n) => n.column)) + 1 : 1;
    const getEntryDelay = (col: number): number => (col / Math.max(1, numColumns - 1)) * chartMotion.duration.dataEntry;
    // Labels must wait for the last staggered column to finish before fading in
    const labelDelay = getEntryDelay(numColumns - 1) + chartMotion.duration.dataEntry;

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
