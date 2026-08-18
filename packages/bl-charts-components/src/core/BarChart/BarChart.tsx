import React, { useState, forwardRef, useRef, useEffect } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import {
    Box,
    Typography,
    Checkbox,
    GlobalStyles,
    useTheme,
    unstable_composeClasses as composeClasses,
} from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import {
    BarChart as RechartsBarChart,
    Bar,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    CartesianAxis,
    ReferenceLine,
    ResponsiveContainer,
} from 'recharts';
import {
    BarChartProps,
    CheckboxLegendProps,
    CircleLegendProps,
    CustomRefLabelProps,
    HorizontalXValueLabelProps,
    HorizontalYCategoryLabelProps,
    MultiPointTooltipWithHeadingProps,
    XChannelValueLabelProps,
    YChannelValueLabelProps,
    ThresholdBarShapeProps,
} from './types';
import { BarChartClassKey, BarChartClasses, getBarChartUtilityClass } from './BarChartClasses';
import { dataVisLightColors, dataVisDarkColors, dataVisUnderlay, chartMotion } from '../../tokens';
import { renderBarChartUnderlay } from '../../components/ChartUnderlay/ChartUnderlay';

const useUtilityClasses = (ownerState: { classes?: BarChartClasses }): Record<BarChartClassKey, string> => {
    const { classes } = ownerState;

    const slots = {
        root: ['root'],
        chartContainer: ['chartContainer'],
        legend: ['legend'],
        legendItem: ['legendItem'],
        legendLabel: ['legendLabel'],
    };

    return composeClasses(slots, getBarChartUtilityClass, classes);
};

/**
 * Helper function to create an SVG path for a rectangle with rounded terminal corners.
 * For vertical bars this rounds either the top or bottom edge; for horizontal bars this
 * rounds either the right or left edge.
 */
const getRoundedRectPath = (
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    isHorizontal = false,
    roundLeadingEdge = false
): string => {
    const r = Math.min(radius, width / 2, height / 2);
    if (isHorizontal) {
        if (roundLeadingEdge) {
            // Round only left corners (topLeft, bottomLeft)
            return `
                M ${x + width},${y}
                L ${x + r},${y}
                Q ${x},${y} ${x},${y + r}
                L ${x},${y + height - r}
                Q ${x},${y + height} ${x + r},${y + height}
                L ${x + width},${y + height}
                L ${x + width},${y}
                Z
            `;
        }
        // Round only right corners (topRight, bottomRight)
        return `
            M ${x},${y}
            L ${x + width - r},${y}
            Q ${x + width},${y} ${x + width},${y + r}
            L ${x + width},${y + height - r}
            Q ${x + width},${y + height} ${x + width - r},${y + height}
            L ${x},${y + height}
            L ${x},${y}
            Z
        `;
    }
    if (roundLeadingEdge) {
        // Round only bottom corners (bottomLeft, bottomRight)
        return `
            M ${x},${y}
            L ${x},${y + height - r}
            Q ${x},${y + height} ${x + r},${y + height}
            L ${x + width - r},${y + height}
            Q ${x + width},${y + height} ${x + width},${y + height - r}
            L ${x + width},${y}
            L ${x},${y}
            Z
        `;
    }
    // Round only top corners (topLeft, topRight)
    return `
        M ${x},${y + height}
        L ${x},${y + r}
        Q ${x},${y} ${x + r},${y}
        L ${x + width - r},${y}
        Q ${x + width},${y} ${x + width},${y + r}
        L ${x + width},${y + height}
        L ${x},${y + height}
        Z
    `;
};

const BAR_GROW_VERTICAL = 'blui-bar-grow-vertical';
const BAR_GROW_HORIZONTAL = 'blui-bar-grow-horizontal';

const barEntryKeyframes = (
    <GlobalStyles
        styles={{
            [`@keyframes ${BAR_GROW_VERTICAL}`]: {
                from: { transform: 'scaleY(0)' },
                to: { transform: 'scaleY(1)' },
            },
            [`@keyframes ${BAR_GROW_HORIZONTAL}`]: {
                from: { transform: 'scaleX(0)' },
                to: { transform: 'scaleX(1)' },
            },
        }}
    />
);

/**
 * Custom bar shape that renders a two-tone bar when threshold is exceeded.
 * The portion below threshold uses the normal fill color, and the portion
 * above threshold uses the thresholdColor.
 */
const ThresholdBarSegments = (props: ThresholdBarShapeProps): JSX.Element => {
    const {
        x,
        y,
        width,
        height,
        fill,
        thresholds,
        value,
        stackStartValue,
        stackEndValue,
        radius,
        isHorizontal,
        strokeWidth,
    } = props;

    const numericValue = Number(value);
    const isNegativeValue = numericValue < 0;

    // Recharts can provide negative width/height for bars below/left of baseline.
    // Normalize geometry so SVG shapes always receive non-negative dimensions.
    const normalizedX = width < 0 ? x + width : x;
    const normalizedY = height < 0 ? y + height : y;
    const normalizedWidth = Math.abs(width);
    const normalizedHeight = Math.abs(height);

    // Round the exposed terminal edge for both positive and negative bars.
    const terminalRadius = isHorizontal ? (radius?.[1] ?? 0) : (radius?.[0] ?? 0);

    // Apply gap for stacked bars by adjusting dimensions
    const gap = strokeWidth || 0;
    const adjustedHeight = isHorizontal ? normalizedHeight : Math.max(0, normalizedHeight - gap);
    const adjustedWidth = isHorizontal ? Math.max(0, normalizedWidth - gap) : normalizedWidth;
    const adjustedY = isHorizontal ? normalizedY : normalizedY + (isNegativeValue ? 0 : gap);

    const sortedThresholds = [...(thresholds ?? [])]
        .filter((item) => !Number.isNaN(Number(item.ifAbove)))
        .sort((a, b) => Number(a.ifAbove) - Number(b.ifAbove));

    // If no threshold defined, render normal bar with top-only rounded corners
    if (sortedThresholds.length === 0 || Number.isNaN(numericValue)) {
        if (terminalRadius === 0) {
            return (
                <rect
                    x={normalizedX}
                    y={adjustedY}
                    width={adjustedWidth}
                    height={adjustedHeight}
                    fill={fill}
                    style={{ cursor: 'pointer' }}
                />
            );
        }
        return (
            <path
                d={getRoundedRectPath(
                    normalizedX,
                    adjustedY,
                    adjustedWidth,
                    adjustedHeight,
                    terminalRadius,
                    isHorizontal,
                    isNegativeValue
                )}
                fill={fill}
                style={{ cursor: 'pointer' }}
            />
        );
    }

    const getColorAtValue = (numericPoint: number): string => {
        let currentColor = fill;
        sortedThresholds.forEach((item) => {
            if (numericPoint >= Number(item.ifAbove)) {
                currentColor = item.color ?? currentColor;
            }
        });
        return currentColor;
    };

    const segmentStartValue = stackStartValue ?? (numericValue >= 0 ? 0 : numericValue);
    const segmentEndValue = stackEndValue ?? (numericValue >= 0 ? numericValue : 0);
    const barStart = Math.min(segmentStartValue, segmentEndValue);
    const barEnd = Math.max(segmentStartValue, segmentEndValue);
    const totalSpan = barEnd - barStart;

    if (totalSpan <= 0) {
        return (
            <rect
                x={normalizedX}
                y={adjustedY}
                width={adjustedWidth}
                height={adjustedHeight}
                fill={fill}
                style={{ cursor: 'pointer' }}
            />
        );
    }

    const boundaries = [
        barStart,
        ...sortedThresholds
            .map((item) => Number(item.ifAbove))
            .filter((numericThreshold) => numericThreshold > barStart && numericThreshold < barEnd),
        barEnd,
    ];

    const mergedSegments = boundaries
        .slice(0, -1)
        .map((segmentStart, index) => {
            const segmentEnd = boundaries[index + 1];
            const sampleValue = (segmentStart + segmentEnd) / 2;
            return {
                start: segmentStart,
                end: segmentEnd,
                color: getColorAtValue(sampleValue),
            };
        })
        .filter((segment) => segment.end > segment.start)
        .reduce<Array<{ start: number; end: number; color: string }>>((acc, segment) => {
            const last = acc[acc.length - 1];
            if (last && last.color === segment.color) {
                last.end = segment.end;
                return acc;
            }
            acc.push(segment);
            return acc;
        }, []);

    if (mergedSegments.length === 1 && mergedSegments[0].color === fill) {
        if (terminalRadius === 0) {
            return (
                <rect
                    x={normalizedX}
                    y={adjustedY}
                    width={adjustedWidth}
                    height={adjustedHeight}
                    fill={fill}
                    style={{ cursor: 'pointer' }}
                />
            );
        }
        return (
            <path
                d={getRoundedRectPath(
                    normalizedX,
                    adjustedY,
                    adjustedWidth,
                    adjustedHeight,
                    terminalRadius,
                    isHorizontal,
                    isNegativeValue
                )}
                fill={fill}
                style={{ cursor: 'pointer' }}
            />
        );
    }

    if (isHorizontal) {
        return (
            <g style={{ cursor: 'pointer' }}>
                {mergedSegments.map((segment, index) => {
                    const segmentX = normalizedX + ((segment.start - barStart) / totalSpan) * adjustedWidth;
                    const segmentWidth = ((segment.end - segment.start) / totalSpan) * adjustedWidth;
                    const isTerminalSegment = index === mergedSegments.length - 1;

                    if (isTerminalSegment && terminalRadius !== 0) {
                        return (
                            <path
                                key={`segment-${index}`}
                                d={getRoundedRectPath(
                                    segmentX,
                                    normalizedY,
                                    segmentWidth,
                                    adjustedHeight,
                                    terminalRadius,
                                    true,
                                    isNegativeValue
                                )}
                                fill={segment.color}
                            />
                        );
                    }

                    return (
                        <rect
                            key={`segment-${index}`}
                            x={segmentX}
                            y={normalizedY}
                            width={segmentWidth}
                            height={adjustedHeight}
                            fill={segment.color}
                        />
                    );
                })}
            </g>
        );
    }

    return (
        <g style={{ cursor: 'pointer' }}>
            {mergedSegments.map((segment, index) => {
                const segmentY = adjustedY + ((barEnd - segment.end) / totalSpan) * adjustedHeight;
                const segmentHeight = ((segment.end - segment.start) / totalSpan) * adjustedHeight;
                const isTerminalSegment = index === mergedSegments.length - 1;

                if (isTerminalSegment && terminalRadius !== 0) {
                    return (
                        <path
                            key={`segment-${index}`}
                            d={getRoundedRectPath(
                                normalizedX,
                                segmentY,
                                adjustedWidth,
                                segmentHeight,
                                terminalRadius,
                                false,
                                isNegativeValue
                            )}
                            fill={segment.color}
                        />
                    );
                }

                return (
                    <rect
                        key={`segment-${index}`}
                        x={normalizedX}
                        y={segmentY}
                        width={adjustedWidth}
                        height={segmentHeight}
                        fill={segment.color}
                    />
                );
            })}
        </g>
    );
};

/**
 * Wraps a bar shape in its own entry animation so each bar grows from the axis
 * baseline after the configured stagger delay.
 */
const ThresholdBarShape = (props: ThresholdBarShapeProps): JSX.Element => {
    const {
        x,
        y,
        width,
        height,
        value,
        isHorizontal,
        animationDelay = 0,
        animationDuration = chartMotion.duration.barEntry,
        animationEasing = chartMotion.easing.dataEntry,
        animate = true,
        onAnimationComplete,
        opacity = 1,
    } = props;

    const normalizedX = width < 0 ? x + width : x;
    const normalizedY = height < 0 ? y + height : y;
    const isNegativeValue = Number(value) < 0;

    if (!animate) {
        return (
            <g opacity={opacity}>
                <ThresholdBarSegments {...props} />
            </g>
        );
    }

    // Anchor the scale transform on the baseline edge of the bar.
    const originX = isHorizontal && isNegativeValue ? normalizedX + Math.abs(width) : normalizedX;
    const originY = !isHorizontal && !isNegativeValue ? normalizedY + Math.abs(height) : normalizedY;

    return (
        <g
            opacity={opacity}
            onAnimationEnd={onAnimationComplete}
            style={{
                transformOrigin: `${originX}px ${originY}px`,
                animation: `${isHorizontal ? BAR_GROW_HORIZONTAL : BAR_GROW_VERTICAL} ${animationDuration}ms ${animationEasing} ${animationDelay}ms both`,
            }}
        >
            <ThresholdBarSegments {...props} />
        </g>
    );
};

const CustomRefLabel = ({
    refLineStyle,
    pos,
    viewBox,
    yRefLabelText,
    xRefLabelText,
    isOutside,
    labelStyle,
    backgroundStyle,
}: CustomRefLabelProps): JSX.Element => {
    const base = useTheme();
    // `theme.vars.palette` exposes colors as `var(--mui-palette-*)` references that
    // resolve to the active color scheme in CSS/SVG; `theme.palette` is always the
    // default (light) scheme on a CSS-variables theme. Falls back to `theme.palette`
    // for consumers not using a CSS-variables theme.
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };

    const textRef = useRef<SVGTextElement | null>(null);
    const [textBox, setTextBox] = useState<{ x: number; y: number; width: number; height: number } | null>(null);

    // Default viewBox values if not provided
    const vb = viewBox ?? { x: 0, y: 0, width: 0, height: 0 };

    const isHorizontalXRefLabel = pos === 'y' && !yRefLabelText && !!xRefLabelText;
    const rightOffset = (isOutside ? 60 : 30) + (isHorizontalXRefLabel ? 100 : 0);

    // Calculate yLabelX position based on viewBox width and isOutside flag
    const yLabelX = vb.width + rightOffset;

    const positionRef = (): number => vb.width + rightOffset;

    // Calculate dynamic chip width based on text length
    const labelText = pos === 'y' ? (yRefLabelText ?? xRefLabelText) : xRefLabelText;
    const textLength = labelText?.length || 0;
    // Max characters before truncation (approximately 100 chars fits in ~612px)
    const maxChars = 100;
    // Truncate text with ellipsis if too long
    const displayText = labelText && textLength > maxChars ? `${labelText.slice(0, maxChars - 1)}…` : labelText;

    // Measure text bounding box for chip variant (matching LineChart behavior)
    useEffect(() => {
        const node = textRef.current as unknown as {
            getBBox?: () => { x: number; y: number; width: number; height: number };
        } | null;
        if (node?.getBBox) {
            const box = node.getBBox();
            setTextBox({ x: box.x, y: box.y, width: box.width, height: box.height });
        }
    }, [labelText, vb.x, vb.y, vb.width, vb.height, refLineStyle]);

    // Tag/chip style label: Open Sans Bold 10px, uppercase, 1px letter-spacing (Figma "Label tag").
    // The label sits on an inverted pill (background = text.primary), so its text uses the surface
    // color (background.paper) to stay legible and theme-aware in both light and dark modes.
    const chipTextStyle: React.CSSProperties = {
        fontFamily: 'Open Sans',
        fontStyle: 'normal',
        fontWeight: 700,
        fontSize: '10px',
        lineHeight: '16px',
        letterSpacing: '1px',
        fill: theme.palette.background.paper,
    };

    // Chip padding values (matching LineChart)
    const chipPadX = 6;
    const chipPadY = 3;

    return !refLineStyle || refLineStyle === 'text' ? (
        <g>
            {backgroundStyle && (
                <rect
                    x={pos === 'y' ? positionRef() - (backgroundStyle.width ?? 60) : vb.x - 30}
                    y={pos === 'y' ? vb.y - 8 : vb.y + 20}
                    width={backgroundStyle.width ?? 60}
                    height={backgroundStyle.height ?? 20}
                    fill={backgroundStyle.fill ?? '#ffffff'}
                    fillOpacity={backgroundStyle.fillOpacity ?? 1}
                    stroke={backgroundStyle.stroke}
                    strokeWidth={backgroundStyle.strokeWidth}
                    strokeOpacity={backgroundStyle.strokeOpacity}
                    rx={backgroundStyle.rx}
                    ry={backgroundStyle.ry}
                />
            )}
            <text
                x={pos === 'y' ? yLabelX : vb.x}
                y={pos === 'y' ? vb.y : vb.y + 20}
                dy={pos === 'y' ? 3 : 0}
                dx={pos === 'y' ? 0 : 0}
                textAnchor={pos === 'y' ? 'end' : 'middle'}
                fill={theme.palette.text.primary}
                stroke={theme.palette.background.paper}
                strokeWidth={3}
                strokeLinejoin="round"
                strokeLinecap="round"
                paintOrder="stroke fill"
                style={{
                    fontFamily: theme.typography.fontFamily as string,
                    fontSize: '14px',
                    fontStyle: 'normal',
                    fontWeight: 700,
                    lineHeight: '16px',
                    letterSpacing: '0.2px',
                    ...labelStyle,
                }}
            >
                {displayText}
            </text>
        </g>
    ) : (
        // Chip/tag style: a dark rounded tag with a white uppercase label (matching LineChart).
        ((): JSX.Element => {
            const chipText = (displayText ?? '').toUpperCase();
            const chipTextX = pos === 'y' ? yLabelX - 6 : vb.x;
            const chipTextY = pos === 'y' ? vb.y : vb.y + 12;
            const chipAnchor = pos === 'y' ? 'end' : 'middle';
            const rectX = textBox ? textBox.x - chipPadX : 0;
            const rectY = textBox ? textBox.y - chipPadY : 0;
            const rectW = textBox ? textBox.width + chipPadX * 2 : 0;
            const rectH = textBox ? textBox.height + chipPadY * 2 : 0;

            return (
                <g>
                    {textBox && (
                        <rect
                            x={
                                backgroundStyle?.width
                                    ? pos === 'y'
                                        ? chipTextX - backgroundStyle.width
                                        : vb.x - backgroundStyle.width / 2
                                    : rectX
                            }
                            y={
                                backgroundStyle?.height
                                    ? pos === 'y'
                                        ? vb.y - backgroundStyle.height / 2
                                        : vb.y + 12 - backgroundStyle.height / 2
                                    : rectY
                            }
                            width={backgroundStyle?.width ?? rectW}
                            height={backgroundStyle?.height ?? rectH}
                            rx={backgroundStyle?.rx ?? 2}
                            fill={backgroundStyle?.fill ?? theme.palette.text.primary}
                            fillOpacity={backgroundStyle?.fillOpacity ?? 1}
                            stroke={backgroundStyle?.stroke}
                            strokeWidth={backgroundStyle?.strokeWidth}
                            strokeOpacity={backgroundStyle?.strokeOpacity}
                        />
                    )}
                    <text
                        ref={textRef}
                        x={chipTextX}
                        y={chipTextY}
                        dy={pos === 'y' ? 4 : 0}
                        textAnchor={chipAnchor}
                        style={{
                            ...chipTextStyle,
                            ...labelStyle,
                        }}
                    >
                        {chipText}
                    </text>
                </g>
            );
        })()
    );
};

const handleLegendClick = (
    dataKey: string,
    disable: string[],
    setDisable: React.Dispatch<React.SetStateAction<string[]>>
): void => {
    if (disable.includes(dataKey)) {
        setDisable([...disable.filter((obj) => obj !== dataKey)]);
    } else {
        setDisable([...disable, dataKey]);
    }
};

const CheckboxLegend = ({
    payload,
    disable,
    checked,
    handleLegendChange,
    setDisable,
    generatedClasses,
}: CheckboxLegendProps & {
    generatedClasses: Record<BarChartClassKey, string>;
}): JSX.Element => (
    <Box
        role="group"
        aria-label="Chart legend - toggle bar visibility"
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingBottom: '30px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry, index) => {
            const { dataKey, color } = entry;
            return (
                <Box
                    key={dataKey}
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        lineHeight: '20px',
                        height: '20px',
                        paddingRight: '30px',
                    }}
                    className={generatedClasses.legendItem}
                >
                    <Checkbox
                        checked={checked ? checked[index] : false}
                        name={dataKey}
                        aria-label={`Toggle ${dataKey} visibility`}
                        sx={{
                            color,
                            '&.Mui-checked': {
                                color: { color },
                            },
                            '&:hover': {
                                backgroundColor: 'transparent',
                            },
                        }}
                        onChange={() => {
                            handleLegendClick(dataKey, disable, setDisable);
                            if (handleLegendChange) {
                                handleLegendChange(index);
                            }
                        }}
                    />
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }} className={generatedClasses.legendLabel}>
                        {dataKey}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);

const CircleLegend = ({
    payload,
    hoveredLegendKey,
    generatedClasses,
    onLegendHover,
    onLegendLeave,
}: CircleLegendProps & {
    generatedClasses: Record<BarChartClassKey, string>;
    onLegendHover?: (dataKey: string) => void;
    onLegendLeave?: () => void;
}): JSX.Element => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry) => {
            const { dataKey, color } = entry;
            // Bar hover dims by category (all paired/stacked series stay visible), so only
            // dim legend items in response to hovering the legend itself.
            const isDimmed = hoveredLegendKey !== null && hoveredLegendKey !== dataKey;
            return (
                <Box
                    key={dataKey}
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: onLegendHover ? 'pointer' : undefined,
                        opacity: isDimmed ? chartMotion.hover.legend.unselectedOpacity : 1,
                    }}
                    className={generatedClasses.legendItem}
                    onMouseEnter={() => onLegendHover?.(dataKey)}
                    onMouseLeave={() => onLegendLeave?.()}
                >
                    <Box
                        sx={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            backgroundColor: color,
                        }}
                    />
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }} className={generatedClasses.legendLabel}>
                        {dataKey}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);

const XChannelValueLabel = ({
    x,
    y,
    payload,
    xAxisValueFormatter,
    channelFont,
    useSvgText,
}: XChannelValueLabelProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);
    const displayValue = xAxisValueFormatter ? xAxisValueFormatter(payload.value) : payload.value;

    if (useSvgText) {
        return (
            <text x={numX} y={numY + 12} textAnchor="middle" fontSize={channelFont} fill="currentColor">
                {displayValue}
            </text>
        );
    }

    return (
        <foreignObject x={numX - 50} y={numY} width="100px" height="417px">
            <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                <ChannelValue
                    value={displayValue}
                    fontSize={channelFont}
                    unitSpace="show"
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </Box>
        </foreignObject>
    );
};

const YChannelValueLabel = ({
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    yAxisValueFormatter,
    channelFont,
    useSvgText,
}: YChannelValueLabelProps): JSX.Element => {
    const numY = typeof y === 'number' ? y : Number(y);
    const labelHeight = 20;
    const ypos = numY - labelHeight / 2;
    const displayValue = yAxisValueFormatter ? yAxisValueFormatter(payload.value) : payload.value;
    const withPrefixedUnit = (value: string | number): string => {
        if (!yAxisUnit) return `${value}`;
        return yAxisUnitPrefix ? `${yAxisUnit} ${value}` : `${value} ${yAxisUnit}`;
    };

    if (useSvgText) {
        const formattedText =
            yAxisValueFormatter || yAxisUnitPrefix ? withPrefixedUnit(displayValue) : withPrefixedUnit(payload.value);
        return (
            <text x={55} y={numY + 4} textAnchor="end" fontSize={channelFont} fill="currentColor">
                {formattedText}
            </text>
        );
    }

    return (
        <foreignObject x="0" y={ypos} width="65px" height={`${labelHeight}px`}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                }}
            >
                {yAxisValueFormatter ? (
                    <Typography
                        sx={{
                            fontSize: channelFont,
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {withPrefixedUnit(displayValue)}
                    </Typography>
                ) : (
                    <ChannelValue
                        value={payload.value}
                        units={yAxisUnit}
                        prefix={yAxisUnitPrefix}
                        fontSize={channelFont}
                        unitSpace="auto"
                        sx={{ '& .BluiChannelValue-units': { fontWeight: 300 } }}
                        placeholder={undefined}
                        onPointerEnterCapture={undefined}
                        onPointerLeaveCapture={undefined}
                    />
                )}
            </Box>
        </foreignObject>
    );
};

const HorizontalXValueLabel = ({
    x,
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    yAxisValueFormatter,
    channelFont,
    useSvgText,
}: HorizontalXValueLabelProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);
    const displayValue = yAxisValueFormatter ? yAxisValueFormatter(payload.value) : payload.value;
    const withPrefixedUnit = (value: string | number): string => {
        if (!yAxisUnit) return `${value}`;
        return yAxisUnitPrefix ? `${yAxisUnit} ${value}` : `${value} ${yAxisUnit}`;
    };

    if (useSvgText) {
        const formattedText =
            yAxisValueFormatter || yAxisUnitPrefix ? withPrefixedUnit(displayValue) : withPrefixedUnit(payload.value);
        return (
            <text x={numX} y={numY + 15} textAnchor="middle" fontSize={channelFont} fill="currentColor">
                {formattedText}
            </text>
        );
    }

    return (
        <foreignObject x={numX - 40} y={numY} width="80px" height="30px">
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    width: '100%',
                    height: '100%',
                }}
            >
                {yAxisValueFormatter ? (
                    <Typography
                        sx={{
                            fontSize: channelFont,
                            whiteSpace: 'nowrap',
                            textAlign: 'center',
                        }}
                    >
                        {withPrefixedUnit(displayValue)}
                    </Typography>
                ) : (
                    <ChannelValue
                        value={payload.value}
                        units={yAxisUnit}
                        prefix={yAxisUnitPrefix}
                        fontSize={channelFont}
                        unitSpace="auto"
                        sx={{ '& .BluiChannelValue-units': { fontWeight: 300 } }}
                        placeholder={undefined}
                        onPointerEnterCapture={undefined}
                        onPointerLeaveCapture={undefined}
                    />
                )}
            </Box>
        </foreignObject>
    );
};

const HorizontalYCategoryLabel = ({
    x,
    y,
    payload,
    channelFont,
    useSvgText,
}: HorizontalYCategoryLabelProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);

    if (useSvgText) {
        return (
            <text x={numX - 16} y={numY + 4} textAnchor="end" fontSize={channelFont} fill="currentColor">
                {payload.value}
            </text>
        );
    }

    return (
        <foreignObject x={numX - 140} y={numY - 10} width="140px" height="30px">
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                    paddingRight: '16px',
                }}
            >
                <ChannelValue
                    value={payload.value}
                    fontSize={channelFont}
                    unitSpace="show"
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </Box>
        </foreignObject>
    );
};

const MultiPointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    yAxisUnitPrefix,
    tooltipFormatter,
}: MultiPointTooltipWithHeadingProps): JSX.Element | null => {
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';

    if (active && payload?.length > 0) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '16px',
                    gap: '8px',
                    background: theme.palette.background.paper,
                    border: `1px solid rgba(77, 92, 106, 0.12)`,
                    boxShadow: isDarkMode
                        ? '0 0 2px 0 rgba(0, 0, 0, 0.48), 0 8px 16px 0 rgba(0, 0, 0, 0.48), 0 10px 32px 0 rgba(0, 0, 0, 0.48)'
                        : '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 8px 16px 0 rgba(0, 0, 0, 0.12), 0 10px 32px 0 rgba(0, 0, 0, 0.12)',
                    borderRadius: '4px',
                    fontFamily: theme.typography.fontFamily,
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '20px',
                    color: theme.palette.text.primary,
                }}
            >
                <Box sx={{ fontWeight: 600, fontSize: '16px' }}>{payload[0].payload[xAxisKey]}</Box>
                {payload.map((line, index) => {
                    const value = payload[0].payload[line.dataKey];
                    const formattedValue = tooltipFormatter
                        ? tooltipFormatter(value, line.dataKey, payload[0].payload)
                        : null;
                    return (
                        <Box key={line.color} sx={{ display: 'flex', flexDirection: 'row', padding: '5px 0px' }}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    width: '14px',
                                    height: '14px',
                                    backgroundColor: line.color || theme.palette.text.primary,
                                    borderRadius: '50%',
                                }}
                            />
                            {formattedValue === null && (
                                <Box sx={{ left: '10px', bottom: '3px', position: 'relative' }}>
                                    {payload[index]?.name}
                                </Box>
                            )}
                            <Box
                                sx={{
                                    paddingLeft: formattedValue !== null ? '10px' : '50px',
                                    bottom: '3px',
                                    position: 'relative',
                                    ...(formattedValue === null && {
                                        float: 'right',
                                        marginLeft: 'auto',
                                        marginRight: 0,
                                    }),
                                }}
                            >
                                {formattedValue !== null ? (
                                    <Typography
                                        sx={{
                                            color: theme.palette.text.primary,
                                            fontSize: '16px',
                                        }}
                                    >
                                        {formattedValue}
                                    </Typography>
                                ) : (
                                    <ChannelValue
                                        key={line.dataKey}
                                        value={value}
                                        prefix={yAxisUnitPrefix}
                                        units={yAxisUnit}
                                        unitSpace="show"
                                        color={theme.palette.text.primary}
                                        placeholder={undefined}
                                        onPointerEnterCapture={undefined}
                                        onPointerLeaveCapture={undefined}
                                    />
                                )}
                            </Box>
                            <br />
                        </Box>
                    );
                })}
            </Box>
        );
    }
    return null;
};

export const BarChart = forwardRef<HTMLDivElement, BarChartProps>((props, ref) => {
    const {
        bars,
        xAxisKey,
        data,
        yAxisUnit,
        tooltip,
        tooltipContent: CustomTooltipContent,
        tooltipFormatter,
        size = 'medium',
        chartHeight,
        chartWidth,
        useSvgText = false,
        orientation = 'vertical',
        legendType = 'standard',
        thresholds: thresholdsProp,
        threshold,
        thresholdColor = dataVisUnderlay.danger,
        underlay,
        barGap = 4,
        barSize = 24,
        yAxisUnitPrefix,
        yAxisValueFormatter,
        yAxisDomain,
        xAxisValueFormatter,
        gridLineCount,
        xReferenceLines: xReferenceLinesProp,
        yReferenceLines: yReferenceLinesProp,
        sx,
        className,
        classes,
        style,
        ariaLabel,
        emptyStateContent,
    } = props;
    const generatedClasses = useUtilityClasses({ classes });
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;
    const isHorizontal = orientation === 'horizontal';
    const channelFont = size === 'large' ? 16 : 12;
    // Recharts radius order: [topLeft, topRight, bottomRight, bottomLeft]
    // For vertical bars: rounded top corners only (topLeft, topRight)
    // For horizontal bars: rounded right corners only (topRight, bottomRight)
    const radiusArray: [number, number, number, number] = isHorizontal
        ? size === 'small'
            ? [0, 2, 2, 0]
            : [0, 3, 3, 0]
        : size === 'small'
          ? [2, 2, 0, 0]
          : [3, 3, 0, 0];
    const [disable, setDisable] = useState<string[]>([]); // Use string[] for disable
    const [checked, setChecked] = useState<boolean[]>(() => Array(bars.length).fill(true));
    const [isHoveringBar, setIsHoveringBar] = useState(false);
    const [hoveredBarKey, setHoveredBarKey] = useState<string | null>(null);
    const [hoveredLegendKey, setHoveredLegendKey] = useState<string | null>(null);
    // Kept outside the shape components because recharts remounts them on every re-render,
    // which would otherwise replay the entry animation on hover.
    const animatedBarsRef = useRef<Set<string>>(new Set());

    // Calculate dimensions early so they're available for empty state
    const defaultHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;
    const maxHeight = chartHeight ?? defaultHeight;
    const defaultWidth = size === 'large' ? 960 : size === 'medium' ? 420 : 320;
    const maxWidth = chartWidth ?? defaultWidth;

    type NormalizedReferenceLine = {
        value: string | number;
        label?: string;
        style?: 'text' | 'chip';
    };

    const xReferenceLines = React.useMemo<NormalizedReferenceLine[]>(
        () => [
            ...(xReferenceLinesProp?.map((refLine) => ({
                value: refLine.value,
                label: refLine.label,
                style: refLine.style,
            })) ?? []),
        ],
        [xReferenceLinesProp]
    );

    const yReferenceLines = React.useMemo<NormalizedReferenceLine[]>(
        () => [
            ...(yReferenceLinesProp?.map((refLine) => ({
                value: refLine.value,
                label: refLine.label,
                style: refLine.style,
            })) ?? []),
        ],
        [yReferenceLinesProp]
    );

    const resolvedThresholds = React.useMemo(() => {
        if (thresholdsProp && thresholdsProp.length > 0) {
            return thresholdsProp.map((thresholdItem) => ({
                ...thresholdItem,
                color: thresholdItem.color ?? thresholdColor,
            }));
        }
        if (threshold !== undefined) {
            return [{ ifAbove: threshold, color: thresholdColor }];
        }
        return [];
    }, [thresholdsProp, threshold, thresholdColor]);

    const thresholdReferenceLines = React.useMemo(
        () =>
            !underlay ? resolvedThresholds.filter((thresholdItem) => !Number.isNaN(Number(thresholdItem.ifAbove))) : [],
        [resolvedThresholds, underlay]
    );

    // Early return for empty data (after hooks to satisfy rules of hooks)
    if (!data || data.length === 0) {
        return (
            <Box
                data-testid="blui-bar-chart-root"
                ref={ref}
                sx={sx}
                className={[className, generatedClasses.root].filter(Boolean).join(' ')}
                style={style}
                role="img"
                aria-label={ariaLabel || 'Bar chart - no data'}
            >
                {emptyStateContent ?? (
                    <Box
                        sx={{
                            width: maxWidth,
                            height: maxHeight,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: `1px dashed ${theme.palette.divider}`,
                            borderRadius: 1,
                            backgroundColor: theme.palette.action.hover,
                        }}
                    >
                        <Typography
                            variant="body2"
                            sx={{
                                color: theme.palette.text.secondary,
                                fontStyle: 'italic',
                            }}
                        >
                            No data available
                        </Typography>
                    </Box>
                )}
            </Box>
        );
    }

    const handleLegendChange = (index: number): void => {
        setChecked((prevChecked) => {
            const newStateCheck = [...prevChecked];
            newStateCheck[index] = !prevChecked[index];
            return newStateCheck;
        });
    };

    const tooltipon = tooltip && (
        <Tooltip
            wrapperStyle={{ outline: 'none', visibility: isHoveringBar ? 'visible' : 'hidden' }}
            cursor={false}
            filterNull
            content={
                CustomTooltipContent ? (
                    (tooltipProps: any): JSX.Element => {
                        const { active, payload, label } = tooltipProps;
                        const formattedPayload =
                            payload?.map((item: any) => ({
                                dataKey: item.dataKey,
                                name: item.name,
                                value: item.value,
                                color: item.color || item.fill,
                                payload: item.payload,
                            })) || [];
                        return (
                            <CustomTooltipContent
                                active={active}
                                payload={formattedPayload}
                                label={label}
                                xAxisKey={xAxisKey}
                                yAxisUnit={yAxisUnit || ''}
                                thresholds={resolvedThresholds}
                                threshold={threshold}
                                thresholdColor={thresholdColor}
                            />
                        );
                    }
                ) : (
                    <MultiPointTooltipWithHeading
                        active={false}
                        payload={[]}
                        xAxisKey={xAxisKey}
                        yAxisUnit={yAxisUnit || ''}
                        yAxisUnitPrefix={yAxisUnitPrefix}
                        thresholds={resolvedThresholds}
                        tooltipFormatter={tooltipFormatter}
                    />
                )
            }
        />
    );
    const tickInterval = Number(size === 'large' ? 0 : size === 'medium' ? 1 : 2);
    const legendPayload = bars.map((bar, index) => ({
        dataKey: bar.dataKey,
        color: bar.fill || bar.stroke || colorPalette[index % colorPalette.length],
        value: bar.dataKey,
    }));

    // Only show legend when there are 2 or more bars
    const showLegend = bars.length > 1 && legendType !== 'none';

    return (
        <Box
            data-testid="blui-bar-chart-root"
            ref={ref}
            sx={sx}
            className={[className, generatedClasses.root].filter(Boolean).join(' ')}
            style={style}
            role="img"
            aria-label={ariaLabel || 'Bar chart'}
        >
            {barEntryKeyframes}
            <Box className={`${size}Axis ${generatedClasses.chartContainer || ''}`} sx={{ maxWidth }}>
                {showLegend &&
                    (legendType === 'standard' ? (
                        <CircleLegend
                            payload={legendPayload}
                            hoveredLegendKey={hoveredLegendKey}
                            generatedClasses={generatedClasses}
                            onLegendHover={setHoveredLegendKey}
                            onLegendLeave={() => setHoveredLegendKey(null)}
                        />
                    ) : (
                        <CheckboxLegend
                            payload={legendPayload}
                            disable={disable}
                            setDisable={setDisable}
                            checked={checked}
                            handleLegendChange={handleLegendChange}
                            generatedClasses={generatedClasses}
                        />
                    ))}
                <ResponsiveContainer height={maxHeight}>
                    <RechartsBarChart
                        layout={isHorizontal ? 'vertical' : 'horizontal'}
                        barCategoryGap="20%"
                        barGap={barGap}
                        barSize={barSize}
                        height={size === 'large' ? 600 : size === 'medium' ? 355 : 255}
                        data={data}
                        stackOffset="sign"
                        margin={{
                            right: 80,
                            top: 18,
                            left: isHorizontal ? 56 : 16,
                        }}
                        // Safety net: per-bar mouseleave can be missed when the cursor exits the chart
                        // quickly (e.g. over a foreignObject label), leaving the hover state stuck.
                        onMouseLeave={() => {
                            setIsHoveringBar(false);
                            setHoveredBarKey(null);
                        }}
                    >
                        <CartesianAxis tickMargin={4} />
                        {underlay &&
                            renderBarChartUnderlay({
                                ...underlay.props,
                                categories: data.map((item) => item[xAxisKey]),
                                chartIsHorizontal: isHorizontal,
                            })}
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke={theme.palette.divider}
                            vertical={isHorizontal}
                            horizontal={!isHorizontal}
                        />
                        {isHorizontal ? (
                            // Horizontal bar chart: XAxis shows values, YAxis shows categories
                            <>
                                <XAxis
                                    type="number"
                                    axisLine={false}
                                    tickLine={false}
                                    {...(gridLineCount !== undefined && { tickCount: gridLineCount })}
                                    tick={(tickProps) => (
                                        <HorizontalXValueLabel
                                            {...tickProps}
                                            yAxisUnit={yAxisUnit}
                                            yAxisUnitPrefix={yAxisUnitPrefix}
                                            yAxisValueFormatter={yAxisValueFormatter}
                                            channelFont={channelFont}
                                            useSvgText={useSvgText}
                                        />
                                    )}
                                    interval="preserveStartEnd"
                                    domain={yAxisDomain}
                                />
                                <YAxis
                                    type="category"
                                    dataKey={xAxisKey}
                                    reversed
                                    axisLine={false}
                                    tickLine={false}
                                    interval={0}
                                    tick={(tickProps) => (
                                        <HorizontalYCategoryLabel
                                            {...tickProps}
                                            channelFont={channelFont}
                                            useSvgText={useSvgText}
                                        />
                                    )}
                                    width={100}
                                    tickMargin={10}
                                />
                            </>
                        ) : (
                            // Vertical bar chart (default)
                            <>
                                <XAxis
                                    axisLine={false}
                                    interval={tickInterval}
                                    dataKey={xAxisKey}
                                    tickLine={false}
                                    tick={(tickProps) => (
                                        <XChannelValueLabel
                                            {...tickProps}
                                            xAxisValueFormatter={xAxisValueFormatter}
                                            channelFont={channelFont}
                                            useSvgText={useSvgText}
                                        />
                                    )}
                                />
                                <YAxis
                                    tickLine={false}
                                    {...(gridLineCount !== undefined && { tickCount: gridLineCount })}
                                    tick={(tickProps) => (
                                        <YChannelValueLabel
                                            {...tickProps}
                                            yAxisUnit={yAxisUnit}
                                            yAxisUnitPrefix={yAxisUnitPrefix}
                                            yAxisValueFormatter={yAxisValueFormatter}
                                            channelFont={channelFont}
                                            useSvgText={useSvgText}
                                        />
                                    )}
                                    axisLine={false}
                                    domain={yAxisDomain}
                                />
                            </>
                        )}
                        {tooltipon}
                        {bars &&
                            bars
                                .filter((bar) => !disable.includes(bar.dataKey))
                                .map((bar, index, filteredBars) => {
                                    // Get original index for consistent color assignment
                                    const originalIndex = bars.findIndex((b) => b.dataKey === bar.dataKey);
                                    // Only apply rounded corners to the topmost bar in a stack
                                    const isTopOfStack = bar.stackId
                                        ? filteredBars.filter((b) => b.stackId === bar.stackId).pop()?.dataKey ===
                                          bar.dataKey
                                        : true;
                                    const barRadius = isTopOfStack
                                        ? radiusArray
                                        : ([0, 0, 0, 0] as [number, number, number, number]);
                                    // Use fill if provided, otherwise use stroke for backward compatibility, otherwise use palette
                                    const barFill =
                                        bar.fill || bar.stroke || colorPalette[originalIndex % colorPalette.length];

                                    const getStackOffsets = (
                                        payload: Record<string, unknown> | undefined
                                    ): {
                                        stackStartValue: number;
                                        stackEndValue: number;
                                    } => {
                                        const resolvedBarValue = Number(payload?.[bar.dataKey] ?? 0);

                                        if (!bar.stackId || Number.isNaN(resolvedBarValue)) {
                                            return {
                                                stackStartValue: resolvedBarValue >= 0 ? 0 : resolvedBarValue,
                                                stackEndValue: resolvedBarValue >= 0 ? resolvedBarValue : 0,
                                            };
                                        }

                                        const priorStackTotal = filteredBars
                                            .slice(0, index)
                                            .reduce((sum, stackedBar) => {
                                                if (stackedBar.stackId !== bar.stackId) {
                                                    return sum;
                                                }

                                                const stackedValue = Number(payload?.[stackedBar.dataKey] ?? 0);
                                                if (Number.isNaN(stackedValue)) {
                                                    return sum;
                                                }

                                                const sameSign =
                                                    resolvedBarValue >= 0 ? stackedValue >= 0 : stackedValue < 0;
                                                return sameSign ? sum + stackedValue : sum;
                                            }, 0);

                                        return {
                                            stackStartValue: priorStackTotal,
                                            stackEndValue: priorStackTotal + resolvedBarValue,
                                        };
                                    };

                                    return (
                                        <Bar
                                            type="monotone"
                                            dataKey={bar.dataKey}
                                            stackId={bar.stackId}
                                            fill={barFill}
                                            key={bar.dataKey}
                                            radius={barRadius}
                                            style={{ cursor: 'pointer' }}
                                            isAnimationActive={false}
                                            onMouseEnter={(_data: unknown, dataIndex: number) => {
                                                setIsHoveringBar(true);
                                                // Track by category only so paired/stacked bars in the same
                                                // category all stay fully opaque together.
                                                setHoveredBarKey(String(dataIndex));
                                            }}
                                            onMouseLeave={() => {
                                                setIsHoveringBar(false);
                                                setHoveredBarKey(null);
                                            }}
                                            shape={(shapeProps: any) => {
                                                const resolvedValue = Number(
                                                    shapeProps.payload?.[bar.dataKey] ?? shapeProps.value ?? 0
                                                );
                                                const { stackStartValue, stackEndValue } = getStackOffsets(
                                                    shapeProps.payload
                                                );
                                                // Stagger left-to-right across categories, then across series.
                                                const barOrder =
                                                    Number(shapeProps.index ?? 0) * filteredBars.length + index;
                                                const animationKey = `${bar.dataKey}-${String(shapeProps.index ?? 0)}`;
                                                const cellKey = String(shapeProps.index ?? 0);
                                                // Keep every bar in the hovered category fully opaque (so paired/stacked
                                                // bars aren't dimmed alongside the one under the cursor); dim other
                                                // categories. Falls back to dimming non-matching series on legend hover.
                                                const cellOpacity = hoveredBarKey
                                                    ? hoveredBarKey === cellKey
                                                        ? 1
                                                        : chartMotion.hover.bar.unselectedOpacity
                                                    : hoveredLegendKey && hoveredLegendKey !== bar.dataKey
                                                      ? chartMotion.hover.legend.unselectedOpacity
                                                      : 1;

                                                return (
                                                    <ThresholdBarShape
                                                        {...shapeProps}
                                                        fill={barFill}
                                                        thresholds={resolvedThresholds}
                                                        value={resolvedValue}
                                                        stackStartValue={stackStartValue}
                                                        stackEndValue={stackEndValue}
                                                        radius={barRadius}
                                                        isHorizontal={isHorizontal}
                                                        strokeWidth={bar.stackId ? 2 : 0}
                                                        opacity={cellOpacity}
                                                        animate={!animatedBarsRef.current.has(animationKey)}
                                                        onAnimationComplete={() => {
                                                            animatedBarsRef.current.add(animationKey);
                                                        }}
                                                        animationDelay={
                                                            barOrder * chartMotion.duration.staggerDelay
                                                        }
                                                        animationDuration={chartMotion.duration.barEntry}
                                                        animationEasing={chartMotion.easing.dataEntry}
                                                    />
                                                );
                                            }}
                                        >   
                                            {data.map((entry) => (
                                                <Cell key={`${entry[xAxisKey]}${bar.dataKey}`} />
                                            ))}
                                        </Bar>
                                    );
                                })}
                        {/* Reference lines */}
                        {xReferenceLines.map((refLine, index) => (
                            <ReferenceLine
                                key={`x-ref-line-${String(refLine.value)}-${index}`}
                                x={isHorizontal ? undefined : refLine.value}
                                y={isHorizontal ? refLine.value : undefined}
                                stroke={theme.palette.text.primary}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        refLineStyle={refLine.style ?? 'text'}
                                        pos={isHorizontal ? 'y' : 'x'}
                                        yRefLabelText={isHorizontal ? undefined : refLine.label}
                                        xRefLabelText={refLine.label}
                                        width="100%"
                                        isOutside={false}
                                        size={size}
                                    />
                                }
                            />
                        ))}
                        {yReferenceLines.map((refLine, index) => (
                            <ReferenceLine
                                key={`y-ref-line-${String(refLine.value)}-${index}`}
                                y={isHorizontal ? undefined : refLine.value}
                                x={isHorizontal ? refLine.value : undefined}
                                stroke={theme.palette.text.primary}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        pos={isHorizontal ? 'x' : 'y'}
                                        isOutside={false}
                                        refLineStyle={refLine.style ?? 'text'}
                                        size={size}
                                        yRefLabelText={refLine.label}
                                        xRefLabelText={refLine.label}
                                        width="100%"
                                    />
                                }
                            />
                        ))}
                        {/* Threshold reference lines */}
                        {thresholdReferenceLines.map((thresholdItem, index) => {
                            const thresholdValue = Number(thresholdItem.ifAbove);
                            const thresholdLabel = `${thresholdItem.ifAbove}${yAxisUnit ? ` ${yAxisUnit}` : ''}`;

                            return (
                                <ReferenceLine
                                    key={`threshold-ref-line-${String(thresholdItem.ifAbove)}-${index}`}
                                    y={isHorizontal ? undefined : thresholdValue}
                                    x={isHorizontal ? thresholdValue : undefined}
                                    stroke={theme.palette.text.primary}
                                    strokeWidth={1}
                                    ifOverflow="visible"
                                    label={
                                        <CustomRefLabel
                                            refLineStyle="text"
                                            pos={isHorizontal ? 'x' : 'y'}
                                            isOutside={false}
                                            yRefLabelText={thresholdLabel}
                                            xRefLabelText={thresholdLabel}
                                            width="100%"
                                            size={size}
                                        />
                                    }
                                />
                            );
                        })}
                    </RechartsBarChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
});

BarChart.displayName = 'BarChart';
