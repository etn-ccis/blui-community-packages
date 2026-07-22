import React, { useState, forwardRef } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import { Box, Typography, Checkbox, useTheme } from '@mui/material';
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
    ReferenceArea,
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
import { ThresholdIcon } from './ThresholdIcon';
import { dataVisLightColors, dataVisDarkColors, dataVisUnderlay } from '../../tokens';

/**
 * Helper function to create an SVG path for a rectangle with only top corners rounded (vertical)
 * or only right corners rounded (horizontal).
 */
const getRoundedRectPath = (
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    isHorizontal = false
): string => {
    const r = Math.min(radius, width / 2, height / 2);
    if (isHorizontal) {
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

/**
 * Custom bar shape that renders a two-tone bar when threshold is exceeded.
 * The portion below threshold uses the normal fill color, and the portion
 * above threshold uses the thresholdColor.
 */
const ThresholdBarShape = (props: ThresholdBarShapeProps): JSX.Element => {
    const { x, y, width, height, fill, threshold, thresholdColor, value, radius, isHorizontal, strokeWidth } = props;

    // For vertical bars, use radius[0] (topLeft); for horizontal bars, use radius[1] (topRight)
    const topRadius = isHorizontal ? radius?.[1] || 0 : radius?.[0] || 0;

    // Apply gap for stacked bars by adjusting dimensions
    const gap = strokeWidth || 0;
    const adjustedHeight = isHorizontal ? height : Math.max(0, height - gap);
    const adjustedWidth = isHorizontal ? Math.max(0, width - gap) : width;
    const adjustedY = isHorizontal ? y : y + gap;

    // If no threshold defined, render normal bar with top-only rounded corners
    if (threshold === undefined) {
        if (topRadius === 0) {
            return (
                <rect
                    x={x}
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
                d={getRoundedRectPath(x, adjustedY, adjustedWidth, adjustedHeight, topRadius, isHorizontal)}
                fill={fill}
                style={{ cursor: 'pointer' }}
            />
        );
    }

    // Determine if value exceeds threshold
    // For positive threshold: value must be positive and > threshold
    // For negative threshold: value must be negative and < threshold (more negative)
    const exceedsThreshold = threshold >= 0 ? value > 0 && value > threshold : value < 0 && value < threshold;

    if (!exceedsThreshold) {
        if (topRadius === 0) {
            return (
                <rect
                    x={x}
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
                d={getRoundedRectPath(x, adjustedY, adjustedWidth, adjustedHeight, topRadius, isHorizontal)}
                fill={fill}
                style={{ cursor: 'pointer' }}
            />
        );
    }

    // Calculate the ratio of the threshold portion using absolute values
    // Clamp to [0, 1] to handle edge cases
    const thresholdRatio = Math.min(1, Math.max(0, Math.abs(threshold) / Math.abs(value)));

    if (isHorizontal) {
        // Horizontal bar: grows from left to right (or right to left for negative)
        const thresholdWidth = adjustedWidth * thresholdRatio;
        const overflowWidth = adjustedWidth - thresholdWidth;

        return (
            <g style={{ cursor: 'pointer' }}>
                {/* Portion up to threshold */}
                <rect x={x} y={y} width={thresholdWidth} height={height} fill={fill} />
                {/* Portion above threshold - only right corners rounded */}
                {topRadius === 0 ? (
                    <rect x={x + thresholdWidth} y={y} width={overflowWidth} height={height} fill={thresholdColor} />
                ) : (
                    <path
                        d={getRoundedRectPath(x + thresholdWidth, y, overflowWidth, height, topRadius, true)}
                        fill={thresholdColor}
                    />
                )}
            </g>
        );
    }
    // Vertical bar: grows from bottom to top (or top to bottom for negative)
    const thresholdHeight = adjustedHeight * thresholdRatio;
    const overflowHeight = adjustedHeight - thresholdHeight;

    return (
        <g style={{ cursor: 'pointer' }}>
            {/* Portion up to threshold (bottom part for positive, top part for negative) */}
            <rect x={x} y={adjustedY + overflowHeight} width={width} height={thresholdHeight} fill={fill} />
            {/* Portion above threshold (top part for positive) - only top corners rounded */}
            {topRadius === 0 ? (
                <rect x={x} y={adjustedY} width={width} height={overflowHeight} fill={thresholdColor} />
            ) : (
                <path
                    d={getRoundedRectPath(x, adjustedY, width, overflowHeight, topRadius, false)}
                    fill={thresholdColor}
                />
            )}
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

    // Default viewBox values if not provided
    const vb = viewBox ?? { x: 0, y: 0, width: 0, height: 0 };

    // Calculate yLabelX position based on viewBox width and isOutside flag
    const yLabelX = isOutside ? vb.width + 60 : vb.width - 10;

    const positionRef = (): number => {
        if (isOutside) {
            return vb.width + 60;
        }
        return vb.width - 10;
    };

    // Calculate dynamic chip width based on text length
    const labelText = pos === 'y' ? yRefLabelText : xRefLabelText;
    const textLength = labelText?.length || 0;
    // Max characters before truncation (approximately 100 chars fits in ~612px)
    const maxChars = 100;
    const maxChipWidth = 612;
    // Truncate text with ellipsis if too long
    const displayText = labelText && textLength > maxChars ? `${labelText.slice(0, maxChars - 1)}…` : labelText;
    // Approximate width: ~6px per character + 12px padding for chip style, capped at maxChipWidth
    const calculatedChipWidth = Math.min(maxChipWidth, Math.max(40, textLength * 6 + 12));

    const defaultTextStyle: React.CSSProperties = {
        fontFamily: theme.typography.fontFamily as string,
        fontStyle: 'normal',
        fontWeight: '600',
        fontSize: '12px',
        lineHeight: '16px',
        textAlign: 'center',
    };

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
        <g>
            <rect
                x={pos === 'y' ? yLabelX - calculatedChipWidth : vb.x - calculatedChipWidth / 2}
                y={pos === 'y' ? vb.y - 9 : vb.y + 11}
                width={backgroundStyle?.width ?? calculatedChipWidth}
                height={backgroundStyle?.height ?? 18}
                rx={backgroundStyle?.rx ?? 0}
                fill={backgroundStyle?.fill ?? theme.palette.text.primary}
                fillOpacity={backgroundStyle?.fillOpacity ?? 1}
                stroke={backgroundStyle?.stroke}
                strokeWidth={backgroundStyle?.strokeWidth}
                strokeOpacity={backgroundStyle?.strokeOpacity}
            />
            <text
                x={pos === 'y' ? yLabelX - calculatedChipWidth / 2 : vb.x}
                y={pos === 'y' ? vb.y : vb.y + 20}
                textAnchor="middle"
                dominantBaseline="central"
                fill={theme.palette.background.paper}
                dy={0}
                dx={0}
                style={{
                    ...defaultTextStyle,
                    fill: theme.palette.background.paper,
                    ...labelStyle,
                }}
            >
                {displayText}
            </text>
        </g>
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
}: CheckboxLegendProps): JSX.Element => (
    <Box
        role="group"
        aria-label="Chart legend - toggle bar visibility"
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingBottom: '30px' }}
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
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }}>{dataKey}</Typography>
                </Box>
            );
        })}
    </Box>
);

const CircleLegend = ({ payload }: CircleLegendProps): JSX.Element => (
    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}>
        {payload.map((entry) => {
            const { dataKey, color } = entry;
            return (
                <Box
                    key={dataKey}
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '8px',
                    }}
                >
                    <Box
                        sx={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            backgroundColor: color,
                        }}
                    />
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }}>{dataKey}</Typography>
                </Box>
            );
        })}
    </Box>
);

/**
 * Helper component for rendering threshold zone icons in ReferenceLine labels.
 * Extracted to avoid eslint no-misused-promises false positive.
 */
const ThresholdZoneIconLabel = ({
    viewBox,
    color,
    icon,
}: {
    viewBox?: { x?: number; y?: number };
    color: string;
    icon: React.ReactNode;
}): JSX.Element => (
    <foreignObject x={(viewBox?.x || 0) + 4} y={(viewBox?.y || 0) + 4} width={16} height={16}>
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: color,
                '& svg': {
                    width: 14,
                    height: 14,
                },
            }}
        >
            {icon}
        </Box>
    </foreignObject>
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
        <foreignObject x={numX - 12} y={numY} width="100px" height="417px">
            <ChannelValue
                value={displayValue}
                fontSize={channelFont}
                unitSpace="show"
                justify-content="flex-start"
                flex-wrap="wrap"
                placeholder={undefined}
                onPointerEnterCapture={undefined}
                onPointerLeaveCapture={undefined}
            />
        </foreignObject>
    );
};

const YChannelValueLabel = ({
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    yAxisUnitSuffix,
    yAxisValueFormatter,
    channelFont,
    useSvgText,
}: YChannelValueLabelProps): JSX.Element => {
    const numY = typeof y === 'number' ? y : Number(y);
    const labelHeight = 20;
    const ypos = numY - labelHeight / 2;
    const displayValue = yAxisValueFormatter ? yAxisValueFormatter(payload.value) : payload.value;
    const prefix = yAxisUnitPrefix || '';
    const suffix = yAxisUnitSuffix || '';

    if (useSvgText) {
        const formattedText =
            yAxisValueFormatter || yAxisUnitPrefix || yAxisUnitSuffix
                ? `${prefix}${displayValue}${suffix}${yAxisUnit ? ` ${yAxisUnit}` : ''}`
                : `${payload.value}${yAxisUnit ? ` ${yAxisUnit}` : ''}`;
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
                {yAxisValueFormatter || yAxisUnitPrefix || yAxisUnitSuffix ? (
                    <Typography
                        sx={{
                            fontSize: channelFont,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }}
                    >
                        {prefix}
                        {displayValue}
                        {suffix}
                        {yAxisUnit ? (
                            <span style={{ fontWeight: 300 }}> {yAxisUnit}</span>
                        ) : (
                            ''
                        )}
                    </Typography>
                ) : (
                    <ChannelValue
                        value={payload.value}
                        units={yAxisUnit}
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
    yAxisUnitSuffix,
    yAxisValueFormatter,
    channelFont,
    useSvgText,
}: HorizontalXValueLabelProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);
    const displayValue = yAxisValueFormatter ? yAxisValueFormatter(payload.value) : payload.value;
    const prefix = yAxisUnitPrefix || '';
    const suffix = yAxisUnitSuffix || '';

    if (useSvgText) {
        const formattedText =
            yAxisValueFormatter || yAxisUnitPrefix || yAxisUnitSuffix
                ? `${prefix}${displayValue}${suffix}${yAxisUnit ? ` ${yAxisUnit}` : ''}`
                : `${payload.value}${yAxisUnit ? ` ${yAxisUnit}` : ''}`;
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
                {yAxisValueFormatter || yAxisUnitPrefix || yAxisUnitSuffix ? (
                    <Typography
                        sx={{
                            fontSize: channelFont,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            textAlign: 'center',
                        }}
                    >
                        {prefix}
                        {displayValue}
                        {suffix}
                        {yAxisUnit ? (
                            <span style={{ fontWeight: 300 }}> {yAxisUnit}</span>
                        ) : (
                            ''
                        )}
                    </Typography>
                ) : (
                    <ChannelValue
                        value={payload.value}
                        units={yAxisUnit}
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
    threshold,
    thresholdZones,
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
                {threshold !== undefined && !thresholdZones && (
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            padding: '5px 0px',
                        }}
                    >
                        <ThresholdIcon color={theme.palette.text.primary} />
                        {!tooltipFormatter && (
                            <Box sx={{ left: '10px', bottom: '0px', position: 'relative' }}>Threshold</Box>
                        )}
                        <Box
                            sx={{
                                paddingLeft: tooltipFormatter ? '10px' : '50px',
                                position: 'relative',
                                ...(!tooltipFormatter && {
                                    float: 'right',
                                    marginLeft: 'auto',
                                    marginRight: 0,
                                }),
                            }}
                        >
                            {tooltipFormatter ? (
                                <Typography
                                    sx={{
                                        color: theme.palette.text.primary,
                                        fontSize: '16px',
                                    }}
                                >
                                    {tooltipFormatter(threshold, 'threshold', payload[0]?.payload || {})}
                                </Typography>
                            ) : (
                                <ChannelValue
                                    value={threshold}
                                    units={yAxisUnit}
                                    unitSpace="show"
                                    color={theme.palette.text.primary}
                                    placeholder={undefined}
                                    onPointerEnterCapture={undefined}
                                    onPointerLeaveCapture={undefined}
                                />
                            )}
                        </Box>
                    </Box>
                )}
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
        legend,
        size = 'medium',
        chartHeight,
        chartWidth,
        useSvgText = false,
        xRefLineValue,
        yRefLineValue,
        yRefLabelText,
        xRefLabelText,
        yRefLineStyle,
        xRefLineStyle,
        orientation = 'vertical',
        legendType = 'circle',
        threshold,
        thresholdColor = dataVisUnderlay.danger,
        thresholdZones,
        barGap = 4,
        barSize = 24,
        yAxisUnitPrefix,
        yAxisUnitSuffix,
        yAxisValueFormatter,
        yAxisDomain,
        xAxisValueFormatter,
        gridLineCount,
        // referenceLines - reserved for future multi-reference-line support (currently unused)
        sx,
        className,
        style,
        ariaLabel,
        emptyStateContent,
    } = props;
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

    // Calculate dimensions early so they're available for empty state
    const defaultHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;
    const maxHeight = chartHeight ?? defaultHeight;
    const defaultWidth = size === 'large' ? 960 : size === 'medium' ? 420 : 320;
    const maxWidth = chartWidth ?? defaultWidth;

    // Compute threshold zones from ifBelow pattern to min/max ranges
    const computedThresholdZones = React.useMemo(() => {
        if (!thresholdZones) return [];

        const zonesWithBounds = thresholdZones.filter((z) => z.ifBelow !== undefined);
        const catchAllZone = thresholdZones.find((z) => z.ifBelow === undefined);
        const sortedZones = [...zonesWithBounds].sort((a, b) => (a.ifBelow ?? 0) - (b.ifBelow ?? 0));

        const result: Array<{ min: number; max: number; color: string; icon?: React.ReactNode }> = [];
        let prevBound = 0;

        for (const zone of sortedZones) {
            result.push({
                min: prevBound,
                max: zone.ifBelow!,
                color: zone.color,
                icon: zone.icon,
            });
            prevBound = zone.ifBelow!;
        }

        // Add catch-all zone if present (extends to a large value)
        if (catchAllZone) {
            result.push({
                min: prevBound,
                max: Number.MAX_SAFE_INTEGER,
                color: catchAllZone.color,
                icon: catchAllZone.icon,
            });
        }

        return result;
    }, [thresholdZones]);

    // Pre-filter zones with icons to avoid filter callback in JSX (avoids eslint no-misused-promises false positive)
    const zonesWithIcons = React.useMemo(
        () =>
            computedThresholdZones
                .map((zone, index) => ({ ...zone, index }))
                .filter((zone): zone is typeof zone & { icon: React.ReactNode } => Boolean(zone.icon)),
        [computedThresholdZones]
    );

    // Early return for empty data (after hooks to satisfy rules of hooks)
    if (!data || data.length === 0) {
        return (
            <Box
                data-testid="blui-bar-chart-root"
                ref={ref}
                sx={sx}
                className={className}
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
                        threshold={threshold}
                        thresholdColor={thresholdColor}
                        thresholdZones={thresholdZones}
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
    const showLegend = legend && bars.length > 1;

    return (
        <Box
            data-testid="blui-bar-chart-root"
            ref={ref}
            sx={sx}
            className={className}
            style={style}
            role="img"
            aria-label={ariaLabel || 'Bar chart'}
        >
            <Box className={`${size}Axis`} sx={{ maxWidth }}>
                {showLegend &&
                    (legendType === 'circle' ? (
                        <CircleLegend payload={legendPayload} />
                    ) : (
                        <CheckboxLegend
                            payload={legendPayload}
                            disable={disable}
                            setDisable={setDisable}
                            checked={checked}
                            handleLegendChange={handleLegendChange}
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
                    >
                        <CartesianAxis tickMargin={4} />
                        {/* Threshold zone backgrounds - rendered before grid so grid lines appear on top */}
                        {computedThresholdZones.map((zone, index) => (
                            <ReferenceArea
                                key={`threshold-zone-${index}`}
                                y1={isHorizontal ? undefined : zone.min}
                                y2={isHorizontal ? undefined : zone.max}
                                x1={isHorizontal ? zone.min : undefined}
                                x2={isHorizontal ? zone.max : undefined}
                                fill={zone.color}
                                fillOpacity={0.15}
                                stroke="none"
                            />
                        ))}
                        {/* Threshold zone icons - positioned at top of each zone */}
                        {zonesWithIcons.map((zone) => (
                            <ReferenceLine
                                key={`threshold-zone-icon-${zone.index}`}
                                y={isHorizontal ? undefined : zone.max}
                                x={isHorizontal ? zone.max : undefined}
                                stroke="none"
                                label={<ThresholdZoneIconLabel color={zone.color} icon={zone.icon} />}
                            />
                        ))}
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
                                            yAxisUnitSuffix={yAxisUnitSuffix}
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
                                            yAxisUnitSuffix={yAxisUnitSuffix}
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

                                    return (
                                        <Bar
                                            type="monotone"
                                            dataKey={bar.dataKey}
                                            stackId={bar.stackId}
                                            fill={barFill}
                                            key={bar.dataKey}
                                            radius={barRadius}
                                            style={{ cursor: 'pointer' }}
                                            onMouseEnter={() => setIsHoveringBar(true)}
                                            onMouseLeave={() => setIsHoveringBar(false)}
                                            shape={(shapeProps: any) => (
                                                <ThresholdBarShape
                                                    {...shapeProps}
                                                    fill={barFill}
                                                    threshold={threshold}
                                                    thresholdColor={thresholdColor}
                                                    value={shapeProps.payload?.[bar.dataKey] || shapeProps.value}
                                                    radius={barRadius}
                                                    isHorizontal={isHorizontal}
                                                    strokeWidth={bar.stackId ? 2 : 0}
                                                />
                                            )}
                                        >
                                            {data.map((entry) => (
                                                <Cell key={`${entry[xAxisKey]}${bar.dataKey}`} />
                                            ))}
                                        </Bar>
                                    );
                                })}
                        {xRefLineValue !== undefined && (
                            <ReferenceLine
                                x={isHorizontal ? undefined : xRefLineValue}
                                y={isHorizontal ? xRefLineValue : undefined}
                                stroke={theme.palette.text.primary}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        refLineStyle={xRefLineStyle || 'text'}
                                        pos={isHorizontal ? 'y' : 'x'}
                                        yRefLabelText={isHorizontal ? xRefLabelText : yRefLabelText}
                                        xRefLabelText={isHorizontal ? yRefLabelText : xRefLabelText}
                                        width="100%"
                                        isOutside={false}
                                        size={size}
                                    />
                                }
                            />
                        )}
                        {yRefLineValue !== undefined && (
                            <ReferenceLine
                                y={isHorizontal ? undefined : yRefLineValue}
                                x={isHorizontal ? yRefLineValue : undefined}
                                stroke={theme.palette.text.primary}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        pos={isHorizontal ? 'x' : 'y'}
                                        isOutside={false}
                                        refLineStyle={yRefLineStyle || 'text'}
                                        size={size}
                                        yRefLabelText={isHorizontal ? xRefLabelText : yRefLabelText}
                                        xRefLabelText={isHorizontal ? yRefLabelText : xRefLabelText}
                                        width="100%"
                                    />
                                }
                            />
                        )}
                        {/* Threshold reference line */}
                        {threshold !== undefined && (
                            <ReferenceLine
                                y={isHorizontal ? undefined : threshold}
                                x={isHorizontal ? threshold : undefined}
                                stroke={theme.palette.text.primary}
                                strokeWidth={1}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        refLineStyle="text"
                                        pos="y"
                                        isOutside={false}
                                        yRefLabelText={`${threshold}${yAxisUnit ? ` ${yAxisUnit}` : ''}`}
                                        width="100%"
                                        size={size}
                                        backgroundStyle={{
                                            fill: theme.palette.background.paper,
                                            fillOpacity: 1,
                                            width: 40,
                                            height: 12,
                                        }}
                                    />
                                }
                            />
                        )}
                    </RechartsBarChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
});

BarChart.displayName = 'BarChart';
