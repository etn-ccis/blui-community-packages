import React, { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import Checkbox from '@mui/material/Checkbox';
import { Box, FormControlLabel, Typography, useTheme, unstable_composeClasses as composeClasses } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import {
    LineChart as RechartsLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ResponsiveContainer,
    Dot,
} from 'recharts';
import {
    LineChartProps,
    LineChartXChannelValueLabelProps,
    LineChartYChannelValueLabelProps,
    LineChartCustomRefLabelProps,
    LineChartCheckboxLegendProps,
    FindMinAndMaxYAxisValuesProps,
    LineChartMultiPointTooltipWithHeadingProps,
    LineChartCustomLegendProps,
    SinglePointTooltipWithHeadingProps,
} from './types';
import { renderChartUnderlay } from '../../components';
import { LineChartClassKey, LineChartClasses, getLineChartUtilityClass } from './LineChartClasses';
import { dataVisDarkColors, dataVisLightColors, chartMotion } from '../../tokens';

const useUtilityClasses = (ownerState: { classes?: LineChartClasses }): Record<LineChartClassKey, string> => {
    const { classes } = ownerState;

    const slots = {
        root: ['root'],
        legend: ['legend'],
        legendItem: ['legendItem'],
        legendLabel: ['legendLabel'],
        xAxisLabel: ['xAxisLabel'],
        yAxisLabel: ['yAxisLabel'],
        tooltip: ['tooltip'],
        tooltipHeading: ['tooltipHeading'],
        tooltipLabel: ['tooltipLabel'],
        tooltipValue: ['tooltipValue'],
        referenceLabel: ['referenceLabel'],
        emptyState: ['emptyState'],
    };

    return composeClasses(slots, getLineChartUtilityClass, classes);
};

//----------------------------------------------------------------------------------------------------
//                                       Common Custom functions
//----------------------------------------------------------------------------------------------------
// function for label of reference line both text and chip style
// The reference line is drawn here (the recharts ReferenceLine stroke is set to transparent) so that
// for the "text" style we can leave a real transparent gap in the line behind the label. This matches
// the Figma design where the line is hidden behind the label with no background color added.
const CustomRefLabel = ({
    refLineStyle,
    pos,
    viewBox,
    yRefLabelText,
    xRefLabelText,
    isOutside,
    surfaceColor,
    generatedClasses,
}: LineChartCustomRefLabelProps & {
    generatedClasses: Record<LineChartClassKey, string>;
}): JSX.Element => {
    const base = useTheme();
    // `theme.vars.palette` exposes colors as `var(--mui-palette-*)` references that
    // resolve to the active color scheme in CSS/SVG; `theme.palette` is always the
    // default (light) scheme on a CSS-variables theme.
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const textRef = useRef<SVGTextElement | null>(null);
    const [textBox, setTextBox] = useState<{ x: number; y: number; width: number; height: number } | null>(null);

    const isHorizontal = pos === 'y';
    const labelText = isHorizontal ? yRefLabelText : xRefLabelText;
    const lineColor = theme.palette.text.primary;

    const lineStart = viewBox.x;
    const lineEndX = viewBox.x + viewBox.width;
    const lineTopY = viewBox.y;
    const lineBottomY = viewBox.y + (viewBox.height ?? 0);
    // Color used to mask (paint over) the reference line and the data line directly behind the label
    // so the label always has clear breathing space. It matches the chart's actual surface color
    // (detected from the container, falling back to the theme surface), so the label reads as a real
    // gap in the lines on any background — matching the Figma design.
    const maskColor = surfaceColor ?? theme.palette.background.paper;

    useEffect(() => {
        const node = textRef.current as unknown as {
            getBBox?: () => { x: number; y: number; width: number; height: number };
        } | null;
        if (node?.getBBox) {
            const box = node.getBBox();
            setTextBox({ x: box.x, y: box.y, width: box.width, height: box.height });
        }
    }, [labelText, viewBox?.x, viewBox?.y, viewBox?.width, viewBox?.height, refLineStyle]);

    // Text style label: Open Sans SemiBold 14px (Figma "Subtitle 2"), uses the theme text color.
    const textStyle: React.CSSProperties = {
        fontFamily: 'Open Sans',
        fontStyle: 'normal',
        fontWeight: 600,
        fontSize: '14px',
        lineHeight: 'normal',
        fill: lineColor,
    };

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

    if (refLineStyle === 'text') {
        // Reference line label sits on the line. The line is drawn fully across and then a mask
        // rectangle (chart surface color) is painted over the label's bounding box so both the
        // reference line and the underlying data line are hidden behind the label, leaving a clean
        // gap around the text. This matches the Figma design where nothing crosses the label.
        const textX = isHorizontal ? (isOutside ? lineEndX + 60 : lineEndX - 24) : viewBox.x;
        const textAnchor = isHorizontal ? (isOutside ? 'start' : 'end') : 'middle';
        const verticalTextY = lineTopY + 40;
        const maskPadX = 4;
        const maskPadY = 2;
        const maskX = textBox ? textBox.x - maskPadX : 0;
        const maskY = textBox ? textBox.y - maskPadY : 0;
        const maskW = textBox ? textBox.width + maskPadX * 2 : 0;
        const maskH = textBox ? textBox.height + maskPadY * 2 : 0;

        return (
            <g>
                {isHorizontal ? (
                    <line x1={lineStart} y1={lineTopY} x2={lineEndX} y2={lineTopY} stroke={lineColor} />
                ) : (
                    <line x1={lineStart} y1={lineTopY} x2={lineStart} y2={lineBottomY} stroke={lineColor} />
                )}
                {textBox && <rect x={maskX} y={maskY} width={maskW} height={maskH} rx={8} fill={maskColor} />}
                <text
                    ref={textRef}
                    x={textX}
                    y={isHorizontal ? lineTopY : verticalTextY}
                    dy={isHorizontal ? 4 : 0}
                    textAnchor={textAnchor}
                    style={textStyle}
                    className={generatedClasses.referenceLabel}
                >
                    {labelText}
                </text>
            </g>
        );
    }

    // Chip/tag style: a dark rounded tag with a white uppercase label. The line keeps a real
    // transparent gap behind the tag (matching Figma) instead of drawing through it.
    const chipText = (labelText ?? '').toUpperCase();
    const chipPadX = 6;
    const chipPadY = 3;
    const chipTextX = isHorizontal ? lineEndX - 6 : lineStart;
    const chipTextY = isHorizontal ? lineTopY : lineTopY + 12;
    const chipAnchor = isHorizontal ? 'end' : 'middle';
    const rectX = textBox ? textBox.x - chipPadX : 0;
    const rectY = textBox ? textBox.y - chipPadY : 0;
    const rectW = textBox ? textBox.width + chipPadX * 2 : 0;
    const rectH = textBox ? textBox.height + chipPadY * 2 : 0;

    return (
        <g>
            {isHorizontal ? (
                textBox ? (
                    <>
                        <line x1={lineStart} y1={lineTopY} x2={rectX} y2={lineTopY} stroke={lineColor} />
                        <line x1={rectX + rectW} y1={lineTopY} x2={lineEndX} y2={lineTopY} stroke={lineColor} />
                    </>
                ) : (
                    <line x1={lineStart} y1={lineTopY} x2={lineEndX} y2={lineTopY} stroke={lineColor} />
                )
            ) : textBox ? (
                <>
                    <line x1={lineStart} y1={lineTopY} x2={lineStart} y2={rectY} stroke={lineColor} />
                    <line x1={lineStart} y1={rectY + rectH} x2={lineStart} y2={lineBottomY} stroke={lineColor} />
                </>
            ) : (
                <line x1={lineStart} y1={lineTopY} x2={lineStart} y2={lineBottomY} stroke={lineColor} />
            )}
            {textBox && (
                <rect x={rectX} y={rectY} width={rectW} height={rectH} rx={2} fill={theme.palette.text.primary} />
            )}
            <text
                ref={textRef}
                x={chipTextX}
                y={chipTextY}
                dy={isHorizontal ? 4 : 0}
                textAnchor={chipAnchor}
                style={chipTextStyle}
                className={generatedClasses.referenceLabel}
            >
                {chipText}
            </text>
        </g>
    );
};

//----------------------------------------------------------------------------------------------------
//                                    Custom functions for Standard Line Chart
//----------------------------------------------------------------------------------------------------

// function to return the highest and lowest value for the YAxis
const FindMinAndMaxYAxisValues = ({
    array,
    lines,
    isPredictive,
    yAxisKey,
}: FindMinAndMaxYAxisValuesProps): { min: number; max: number } => {
    const allValues: number[] = [];

    if (isPredictive && yAxisKey) {
        // Predictive data is nested: each line maps (by index) to a `data` element whose `dataKey1`
        // (actual) and `dataKey2` (predicted) properties are arrays of points, with the numeric value
        // stored under `yAxisKey`. Walk both series to collect every value.
        lines.forEach((line, index) => {
            const item = array[index];
            if (!item) return;
            const dataKey1 = 'dataKey1' in line ? line.dataKey1 : undefined;
            const dataKey2 = 'dataKey2' in line ? line.dataKey2 : undefined;
            [dataKey1, dataKey2].forEach((seriesKey) => {
                const series = seriesKey ? item[seriesKey] : undefined;
                if (Array.isArray(series)) {
                    series.forEach((point) => {
                        const value = point?.[yAxisKey];
                        if (typeof value === 'number') {
                            allValues.push(value);
                        }
                    });
                }
            });
        });
    } else {
        const linesDataKeyArray = lines.map((item) => item.dataKey);
        array.forEach((item) => {
            linesDataKeyArray.forEach((key) => {
                if (key in item) {
                    allValues.push(item[key]);
                }
            });
        });
    }

    // Guard against an empty collection (Math.min/max would otherwise return ±Infinity and break the
    // y-axis domain). Fall back to a neutral 0..0 range so the chart still renders.
    if (allValues.length === 0) {
        return { min: 0, max: 0 };
    }

    return {
        min: Math.min.apply(null, allValues),
        max: Math.max.apply(null, allValues),
    };
};

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
// The heading is the x-axis value.
const MultiPointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    yAxisUnitPrefix,
    lines,
    generatedClasses,
}: LineChartMultiPointTooltipWithHeadingProps & {
    generatedClasses: Record<LineChartClassKey, string>;
}): JSX.Element | null => {
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;

    // Resolve dot color from the matching line definition; otherwise fall back to the tooltip payload color.
    const getDotColor = (dataKey: string | number, fallback?: string): string | undefined => {
        const lineIndex = lines?.findIndex((line) => line.dataKey === dataKey) ?? -1;
        if (lineIndex >= 0) {
            return lines?.[lineIndex]?.stroke ?? colorPalette[lineIndex % colorPalette.length] ?? fallback;
        }
        return fallback;
    };

    // For predictive charts the measured series ends and the forecast series starts at the same
    // x value (e.g. "18:00"), so recharts reports both points in the tooltip payload for that x.
    // At that shared point the measured reading is the real value, so hide the forecast entry to
    // avoid a duplicate row and show only the measured data.
    const forecastLabelsToHide = new Set<string>();
    (lines as Array<{ dataLabel1?: string; dataLabel2?: string }> | undefined)?.forEach((line) => {
        const measuredLabel = line?.dataLabel1;
        const forecastLabel = line?.dataLabel2;
        if (measuredLabel && forecastLabel) {
            const hasMeasured = payload?.some((p) => p.name === measuredLabel);
            const hasForecast = payload?.some((p) => p.name === forecastLabel);
            if (hasMeasured && hasForecast) {
                forecastLabelsToHide.add(forecastLabel);
            }
        }
    });
    const visiblePayload = (payload ?? []).filter((p) => !forecastLabelsToHide.has(p.name));

    if (active && visiblePayload.length > 0) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '16px 24px',
                    gap: '12px',
                    background: isDarkMode ? '#13181B' : '#FFFFFF',
                    border: `1px solid rgba(77, 92, 106, 0.12)`,
                    boxShadow: isDarkMode
                        ? '0 0 2px 0 rgba(0, 0, 0, 0.48), 0 8px 16px 0 rgba(0, 0, 0, 0.48), 0 10px 32px 0 rgba(0, 0, 0, 0.48)'
                        : '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 8px 16px 0 rgba(0, 0, 0, 0.12), 0 10px 32px 0 rgba(0, 0, 0, 0.12)',
                    borderRadius: '8px',
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontSize: '16px',
                    lineHeight: 'normal',
                    color: theme.palette.text.primary,
                    minWidth: '180px',
                    width: 'fit-content',
                }}
                className={generatedClasses.tooltip}
            >
                <Typography
                    sx={{
                        fontFamily: 'Open Sans',
                        fontWeight: 600,
                        fontSize: '16px',
                        lineHeight: 'normal',
                        color: theme.palette.text.primary,
                    }}
                    className={generatedClasses.tooltipHeading}
                >
                    {visiblePayload[0]?.payload[xAxisKey]}
                </Typography>
                {visiblePayload.map((line, index) => (
                    <Box
                        key={`${line.dataKey}-${index}`}
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            width: '100%',
                            gap: '32px',
                        }}
                    >
                        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                            <Box
                                sx={{
                                    width: '12px',
                                    height: '12px',
                                    backgroundColor: getDotColor(line.dataKey, line.color),
                                    borderRadius: '50%',
                                    flexShrink: 0,
                                }}
                            />
                            <Typography
                                sx={{
                                    fontFamily: 'Open Sans',
                                    fontWeight: 400,
                                    fontSize: '16px',
                                    lineHeight: 'normal',
                                    maxWidth: '160px',
                                    color: theme.palette.text.primary,
                                }}
                                className={generatedClasses.tooltipLabel}
                            >
                                {line.name}
                            </Typography>
                        </Box>
                        <ChannelValue
                            key={line.dataKey}
                            value={line.value}
                            units={yAxisUnit}
                            prefix={yAxisUnitPrefix}
                            unitSpace="show"
                            color={theme.palette.text.primary}
                            className={generatedClasses.tooltipValue}
                            placeholder={undefined}
                            onPointerEnterCapture={undefined}
                            onPointerLeaveCapture={undefined}
                        />
                    </Box>
                ))}
            </Box>
        );
    }
    return null;
};

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
const SinglePointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    yAxisUnitPrefix,
    lines,
    generatedClasses,
}: SinglePointTooltipWithHeadingProps & {
    generatedClasses: Record<LineChartClassKey, string>;
}): JSX.Element | null => {
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;

    if (active && (payload?.length ?? 0) > 0 && lines?.length > 0) {
        // Match the hovered series by its `name` first, falling back to `dataKey`. Predictive charts
        // render every <Line> with the same dataKey (yAxisKey), so only the Line `name` (dataLabel)
        // distinguishes the series; matching on dataKey alone would never resolve the hovered line.
        const matchesLine = (p: any, line: { dataKey?: string; name?: string }): boolean =>
            (line.name !== null && p.name === line.name) || (line.dataKey !== null && p.dataKey === line.dataKey);
        const hoveredLine = lines.find((line) => (payload ?? []).some((p) => matchesLine(p, line)));
        if (!hoveredLine) return null;
        const hoveredPayload = (payload ?? []).find((p) => matchesLine(p, hoveredLine));
        if (!hoveredPayload) return null;
        // Use the line's solid stroke for the dot color and fall back to the payload stroke otherwise.
        const hoveredLineIndex = lines.findIndex((line) => line === hoveredLine);
        const dotColor =
            hoveredLine.stroke ??
            (hoveredLineIndex >= 0 ? colorPalette[hoveredLineIndex % colorPalette.length] : undefined) ??
            hoveredPayload.stroke;
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '16px',
                    gap: '12px',
                    background: theme.palette.background.paper,
                    border: `1px solid rgba(77, 92, 106, 0.12)`,
                    boxShadow: isDarkMode
                        ? '0 0 2px 0 rgba(0, 0, 0, 0.48), 0 8px 16px 0 rgba(0, 0, 0, 0.48), 0 10px 32px 0 rgba(0, 0, 0, 0.48)'
                        : '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 8px 16px 0 rgba(0, 0, 0, 0.12), 0 10px 32px 0 rgba(0, 0, 0, 0.12)',
                    borderRadius: '4px',
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '20px',
                    color: theme.palette.text.primary,
                    minWidth: '180px',
                    width: 'fit-content',
                }}
                className={generatedClasses.tooltip}
            >
                <Typography
                    sx={{
                        fontFamily: 'Open Sans',
                        fontWeight: 600,
                        fontSize: '16px',
                        lineHeight: 'normal',
                        color: theme.palette.text.primary,
                    }}
                    className={generatedClasses.tooltipHeading}
                >
                    {hoveredPayload.payload[xAxisKey]}
                </Typography>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                        gap: '24px',
                    }}
                >
                    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                        <Box
                            sx={{
                                display: 'flex',
                                width: '14px',
                                height: '14px',
                                backgroundColor: dotColor,
                                borderRadius: '50%',
                            }}
                        />
                        <Typography className={generatedClasses.tooltipLabel}>{hoveredPayload.name}</Typography>
                    </Box>
                    <ChannelValue
                        key={hoveredLine.dataKey}
                        value={hoveredPayload.value}
                        units={yAxisUnit}
                        prefix={yAxisUnitPrefix}
                        unitSpace="show"
                        color={theme.palette.text.primary}
                        className={generatedClasses.tooltipValue}
                        placeholder={undefined}
                        onPointerEnterCapture={undefined}
                        onPointerLeaveCapture={undefined}
                    />
                </Box>
            </Box>
        );
    }
    return null;
};

const CircleLegend = ({
    payload,
    hoveredDataKey,
    disable,
    setHoveredDataKey,
    generatedClasses,
    onLegendHover,
    onLegendLeave,
}: LineChartCustomLegendProps & {
    hoveredDataKey: string | null;
    disable: string[];
    setHoveredDataKey: React.Dispatch<React.SetStateAction<string | null>>;
    generatedClasses: Record<LineChartClassKey, string>;
    onLegendHover?: (dataKey: string) => void;
    onLegendLeave?: () => void;
}): JSX.Element => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry) => {
            const { dataKey, color, value } = entry;
            const isDimmed = disable.includes(dataKey) || (hoveredDataKey !== null && hoveredDataKey !== dataKey);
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
                    onMouseEnter={() => {
                        setHoveredDataKey(dataKey);
                        onLegendHover?.(dataKey);
                    }}
                    onMouseLeave={() => {
                        setHoveredDataKey(null);
                        onLegendLeave?.();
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
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }} className={generatedClasses.legendLabel}>
                        {value}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);

// handleLegendClick, handleLegendChange, and CheckboxLegend all work together.
// The click/change handlers are used within CheckboxLegend to create an interactive legend.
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
    setDisable,
    checked,
    handleLegendChange,
    generatedClasses,
}: LineChartCheckboxLegendProps & {
    checked: boolean[];
    generatedClasses: Record<LineChartClassKey, string>;
}): JSX.Element => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px', paddingBottom: '16px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry, index) => {
            const { dataKey, color, value } = entry;
            return (
                <FormControlLabel
                    className={generatedClasses.legendItem}
                    key={dataKey}
                    control={
                        <Checkbox
                            checked={checked[index]}
                            name={dataKey}
                            sx={{
                                color,
                                padding: '4px',
                                '& .MuiSvgIcon-root': {
                                    color,
                                },
                                '&.Mui-checked': {
                                    color,
                                },
                            }}
                            onClick={() => {
                                handleLegendClick(dataKey, disable, setDisable);
                                handleLegendChange?.(index);
                            }}
                            value={dataKey}
                        />
                    }
                    label={value}
                />
            );
        })}
    </Box>
);

// Create custom x axis tick with units.  Uses the BLUI channel value style
const XChannelValueLabel = ({
    x,
    y,
    payload,
    channelFont,
    index,
    visibleTicksCount,
    generatedClasses,
}: LineChartXChannelValueLabelProps & {
    generatedClasses: Record<LineChartClassKey, string>;
}): JSX.Element => {
    const boxWidth = 100;
    // Align the first and last labels flush with the x-axis line endpoints (per the Figma design):
    // the first tick's label is left-aligned to the start of the axis, and the last tick's label is
    // right-aligned to the end of the axis so neither overflows past the chart's boundaries.
    const isFirst = index === 0;
    const isLast = typeof visibleTicksCount === 'number' && index === visibleTicksCount - 1;
    const boxX = isLast ? x - boxWidth : isFirst ? x : x - 12;

    return (
        <foreignObject x={boxX} y={y} width={`${boxWidth}px`} height="30px">
            <Box
                sx={{ display: 'flex', justifyContent: isLast ? 'flex-end' : 'flex-start', width: '100%' }}
                className={generatedClasses.xAxisLabel}
            >
                <ChannelValue
                    value={payload.value}
                    fontSize={channelFont}
                    unitSpace="show"
                    sx={{ justifyContent: isLast ? 'flex-end' : 'flex-start', flexWrap: 'wrap' }}
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </Box>
        </foreignObject>
    );
};

// Create custom y axis tick with units.  Uses the BLUI channel value style
const YChannelValueLabel = ({
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    channelFont,
    generatedClasses,
}: LineChartYChannelValueLabelProps & {
    generatedClasses: Record<LineChartClassKey, string>;
}): JSX.Element => {
    const labelHeight = 20;
    const ypos = y - labelHeight / 2;

    return (
        <foreignObject x="0" y={ypos} width={'60px'} height={`${labelHeight}px`}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                }}
                className={generatedClasses.yAxisLabel}
            >
                <ChannelValue
                    value={payload.value}
                    units={yAxisUnit}
                    prefix={yAxisUnitPrefix}
                    fontSize={channelFont}
                    unitSpace="auto"
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </Box>
        </foreignObject>
    );
};

export const LineChart: React.FC<LineChartProps> = (props) => {
    const {
        type,
        lines,
        lineType,
        xAxisKey,
        xAxisInterval,
        data,
        yAxisUnit,
        yAxisUnitPrefix,
        tooltipType = 'none',
        dots = false,
        legendType = 'none',
        size = 'medium',
        yAxisKey,
        underlay,
        useMinMaxDomain = false,
        yAxisDomain,
        gridLineCount,
        lineWidth,
        chartWidth,
        thresholds,
        xReferenceLines,
        yReferenceLines,
        classes = {},
    } = props;
    const generatedClasses = useUtilityClasses({ classes });

    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    // Resolve the active color scheme (accounting for `system`). Used to re-detect the chart's
    // surface color whenever the theme mode flips, since a CSS-variables theme keeps the same
    // `theme` object reference across light/dark and would otherwise never trigger re-detection.
    const resolvedMode = (mode === 'system' ? systemMode : mode) ?? base.palette.mode;
    const colorPalette = resolvedMode === 'dark' ? dataVisDarkColors : dataVisLightColors;
    const channelFont = size === 'large' ? 16 : size === 'medium' ? 14 : 12;
    const isPredictiveData = type === 'predictive' && data?.[0]?.[lines[0]?.dataKey1]?.[0]?.[xAxisKey] !== undefined;
    const [disable, setDisable] = useState<string[]>([]);
    const [hoveredDataKey, setHoveredDataKey] = useState<string | null>(null);
    const [activeLine, setActiveLine] = useState<Array<{ dataKey?: string; name?: string; stroke?: string }>>([]);
    const [hoveredLegendKey, setHoveredLegendKey] = useState<string | null>(null);
    const lineStroke = lineWidth ?? Number(size === 'large' ? 3 : size === 'medium' ? 2 : 2);
    const lineAnimationDuration = 1000;
    const wrapperRef = useRef<HTMLDivElement>(null);
    const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;
    const [checked, setChecked] = useState(lines.map(() => true));

    // Reset checked/disable state when the number of lines changes (e.g. switching between
    // standard and predictive in the playground reuses the same component instance, so the
    // checked array from the previous line count would leave indices beyond its length as
    // undefined — causing inverted checkbox behaviour for the new lines).
    useEffect(() => {
        setChecked(lines.map(() => true));
        setDisable([]);
    }, [lines.length]);

    // Compute the y-axis min/max once (only when needed) instead of calling FindMinAndMaxYAxisValues
    // twice per render. Returns null when auto min/max isn't requested or there's no data.
    const yAxisMinMaxDomain = useMemo(
        () =>
            useMinMaxDomain && data && data.length > 0
                ? FindMinAndMaxYAxisValues({ array: data, lines, isPredictive: isPredictiveData, yAxisKey })
                : null,
        [useMinMaxDomain, data, lines, isPredictiveData, yAxisKey]
    );

    // Detect the chart's actual surface color by walking up from the container to the first ancestor
    // with an opaque background. Reference line labels paint this color behind themselves so they read
    // as a clean gap in the reference/data lines on any background (per the Figma design).
    const [surfaceColor, setSurfaceColor] = useState<string | undefined>(undefined);
    useLayoutEffect(() => {
        const findSurfaceNode = (element: any): any => {
            let node: any = element;
            while (node && node.ownerDocument) {
                const view = node.ownerDocument.defaultView;
                const bg: string = view ? view.getComputedStyle(node).backgroundColor : '';
                if (bg && bg !== 'transparent' && !/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(bg)) {
                    return node;
                }
                node = node.parentElement;
            }
            return undefined;
        };

        const surfaceNode = findSurfaceNode(wrapperRef.current);
        const view: any = (surfaceNode ?? wrapperRef.current)?.ownerDocument?.defaultView;
        const readColor = (): string | undefined => {
            if (!surfaceNode || !view) return undefined;
            return view.getComputedStyle(surfaceNode).backgroundColor;
        };

        // The surface `background-color` usually animates via a CSS transition when the theme mode
        // flips, so a single read can capture a stale mid-transition color and the mask would only
        // settle seconds later on an unrelated re-render. Poll on each animation frame and update the
        // mask color as it changes, stopping once the color has stayed stable for a few frames (or a
        // safety timeout elapses) — this makes the mask follow the transition and land immediately.
        if (!view) {
            setSurfaceColor(readColor());
            return undefined;
        }

        let rafId = 0;
        let lastColor: string | undefined;
        let stableFrames = 0;
        const now = (): number => (view.performance?.now ? view.performance.now() : Date.now());
        const start = now();

        const tick = (): void => {
            const color = readColor();
            if (color !== lastColor) {
                lastColor = color;
                setSurfaceColor(color);
                stableFrames = 0;
            } else {
                stableFrames += 1;
            }
            if (stableFrames < 3 && now() - start < 1000) {
                rafId = view.requestAnimationFrame(tick);
            }
        };

        // Update synchronously first so the very next paint is correct, then keep polling.
        setSurfaceColor(readColor());
        rafId = view.requestAnimationFrame(tick);
        return (): void => view.cancelAnimationFrame(rafId);
    }, [resolvedMode]);

    // Guard against empty/undefined data: the predictive path and the XAxis `data.some(...)` check
    // both dereference `data`, so render a simple empty state instead of crashing.
    if (!data || data.length === 0) {
        return (
            <Box
                data-testid="blui-line-chart-root"
                ref={wrapperRef}
                className={generatedClasses.emptyState}
                role="img"
                aria-label={'Line chart - no data'}
            >
                <Box
                    sx={{
                        width: '100%',
                        height: 100,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        borderRadius: 1,
                        backgroundColor: theme.palette.action.hover,
                        border: `1px dashed ${theme.palette.divider}`,
                    }}
                >
                    <Typography variant="h6" color="text.secondary">
                        No Data Available
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Data will appear here once available
                    </Typography>
                </Box>
            </Box>
        );
    }

    const tooltipon: JSX.Element | null = ((): JSX.Element | null => {
        if (tooltipType === 'none') return null;

        // For non-predictive data, use the appropriate tooltip based on tooltipType
        if (tooltipType === 'single') {
            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={
                        <SinglePointTooltipWithHeading
                            xAxisKey={xAxisKey}
                            yAxisUnit={yAxisUnit ?? ''}
                            yAxisUnitPrefix={yAxisUnitPrefix}
                            lines={activeLine}
                            generatedClasses={generatedClasses}
                        />
                    }
                    cursor={{
                        stroke: theme.palette.text.primary,
                        strokeWidth: 1,
                        strokeDasharray: '6 6',
                    }}
                />
            );
        }

        if (tooltipType === 'multiple') {
            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={
                        <MultiPointTooltipWithHeading
                            xAxisKey={xAxisKey}
                            yAxisUnit={yAxisUnit ?? ''}
                            yAxisUnitPrefix={yAxisUnitPrefix}
                            lines={lines}
                            generatedClasses={generatedClasses}
                        />
                    }
                    cursor={{
                        stroke: theme.palette.text.primary,
                        strokeWidth: 1,
                        strokeDasharray: '6 6',
                    }}
                />
            );
        }

        return null;
    })();

    const legendPayload = lines?.map((line, index) => ({
        dataKey: line.dataKey,
        color: line.stroke ?? colorPalette[index % colorPalette.length],
        value: 'dataLabel' in line ? (line.dataLabel ?? line.dataKey) : line.dataKey,
    }));

    const isAnyLineActive = activeLine.length > 0 || hoveredLegendKey !== null;
    const getLineOpacity = (key: string, legendSeriesKey?: string): number => {
        if (!isAnyLineActive) return 1;
        if (activeLine.some((l) => l.dataKey === key || l.name === key)) return 1;
        if (hoveredLegendKey === key || (legendSeriesKey !== undefined && hoveredLegendKey === legendSeriesKey)) {
            return 1;
        }
        return chartMotion.hover.line.unselectedOpacity;
    };

    const handleLegendChange = (index: number): void => {
        setChecked((prevChecked) => {
            const newStateCheck = [...prevChecked];
            newStateCheck[index] = !prevChecked[index];
            return newStateCheck;
        });
    };

    return (
        <Box
            className={`${generatedClasses.root} ${size}Axis`}
            ref={wrapperRef}
            sx={{
                maxWidth: chartWidth ?? (size === 'large' ? '1080px' : size === 'medium' ? '540px' : '440px'),
            }}
        >
            {legendType &&
                (legendType === 'standard' ? (
                    <CircleLegend
                        payload={legendPayload}
                        hoveredDataKey={hoveredDataKey}
                        disable={disable}
                        setHoveredDataKey={setHoveredDataKey}
                        generatedClasses={generatedClasses}
                        onLegendHover={setHoveredLegendKey}
                        onLegendLeave={() => setHoveredLegendKey(null)}
                    />
                ) : (
                    legendType === 'interactive' && (
                        <CheckboxLegend
                            payload={legendPayload}
                            disable={disable}
                            setDisable={setDisable}
                            checked={checked}
                            handleLegendChange={handleLegendChange}
                            generatedClasses={generatedClasses}
                        />
                    )
                ))}
            <ResponsiveContainer height={maxHeight}>
                <RechartsLineChart
                    data={isPredictiveData ? undefined : data}
                    margin={{
                        left: size === 'large' ? 16 : 8,
                        right: size === 'large' ? 24 : 16,
                        top: 18,
                    }}
                    style={{ cursor: 'pointer' }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
                    <XAxis
                        tickLine={false}
                        dataKey={xAxisKey}
                        allowDuplicatedCategory={false}
                        scale={isPredictiveData ? 'auto' : undefined}
                        interval={xAxisInterval ?? (isPredictiveData ? 'preserveStartEnd' : 0)}
                        minTickGap={isPredictiveData ? 60 : undefined}
                        tick={(tickProps) => (
                            <XChannelValueLabel
                                {...tickProps}
                                x={typeof tickProps.x === 'string' ? parseFloat(tickProps.x) : tickProps.x}
                                y={typeof tickProps.y === 'string' ? parseFloat(tickProps.y) : tickProps.y}
                                channelFont={channelFont}
                                generatedClasses={generatedClasses}
                            />
                        )}
                        strokeDasharray={
                            data.some((item) => lines.some((line) => item[line.dataKey] < 0)) ? '3 3' : undefined
                        }
                        axisLine={false}
                    />
                    <YAxis
                        tickLine={false}
                        tickMargin={10}
                        interval={0}
                        {...(gridLineCount !== undefined && { tickCount: gridLineCount })}
                        tick={(tickProps) => (
                            <YChannelValueLabel
                                {...tickProps}
                                y={typeof tickProps.y === 'string' ? parseFloat(tickProps.y) : tickProps.y}
                                yAxisUnit={yAxisUnit ?? ''}
                                yAxisUnitPrefix={yAxisUnitPrefix}
                                channelFont={channelFont}
                                generatedClasses={generatedClasses}
                            />
                        )}
                        {...(yAxisDomain
                            ? { domain: yAxisDomain }
                            : yAxisMinMaxDomain
                              ? { domain: [yAxisMinMaxDomain.min, yAxisMinMaxDomain.max] }
                              : {})}
                        axisLine={false}
                    />
                    {tooltipon}
                    {underlay && renderChartUnderlay(underlay.props)}
                    {lines.map((line, originalIndex) => {
                        const isDisabled = disable.includes(line.dataKey);
                        const isDimmed = !isDisabled && hoveredDataKey !== null && hoveredDataKey !== line.dataKey;
                        const defaultLineColor = colorPalette[originalIndex % colorPalette.length];
                        const lineColor = line.stroke ?? defaultLineColor;
                        if (isPredictiveData && 'dataKey1' in line && 'dataKey2' in line) {
                            // Use the line's original index so the correct data element is read even
                            // when earlier lines have been filtered out via the interactive legend.
                            const { [line.dataKey1]: actual, [line.dataKey2]: predict } = data[originalIndex];
                            return (
                                <Fragment key={`${line.dataLabel1}-${line.dataLabel2}`}>
                                    <Line
                                        type={lineType ?? 'monotone'}
                                        key={`${line.dataLabel1}`}
                                        name={line.dataLabel1}
                                        data={actual}
                                        dataKey={yAxisKey}
                                        stroke={lineColor}
                                        hide={isDisabled}
                                        opacity={isDimmed ? 0.3 : 1}
                                        dot={
                                            dots && {
                                                fill: lineColor,
                                            }
                                        }
                                        strokeWidth={lineStroke}
                                        strokeOpacity={getLineOpacity(line.dataLabel1, line.dataKey)}
                                        animationDuration={chartMotion.duration.dataEntry}
                                        animationEasing={chartMotion.easing.dataEntry}
                                        activeDot={{
                                            r: 5,
                                            fill: lineColor,
                                            stroke: theme.palette.background.paper,
                                            onMouseOver: (): void => {
                                                setActiveLine([{ name: line.dataLabel1, stroke: lineColor }]);
                                            },
                                            onMouseLeave: (): void => {
                                                setActiveLine([]);
                                            },
                                        }}
                                    />
                                    <Line
                                        name={line.dataLabel2}
                                        key={`${line.dataLabel2}`}
                                        type={lineType ?? 'monotone'}
                                        data={predict}
                                        dataKey={yAxisKey}
                                        stroke={lineColor}
                                        hide={isDisabled}
                                        opacity={isDimmed ? 0.3 : 1}
                                        animationBegin={lineAnimationDuration}
                                        dot={
                                            dots && {
                                                fill: lineColor,
                                            }
                                        }
                                        strokeDasharray="3 3"
                                        strokeWidth={lineStroke}
                                        strokeOpacity={getLineOpacity(line.dataLabel2, line.dataKey)}
                                        animationDuration={chartMotion.duration.dataEntry}
                                        animationEasing={chartMotion.easing.dataEntry}
                                        activeDot={{
                                            r: 5,
                                            fill: lineColor,
                                            stroke: theme.palette.background.paper,
                                            onMouseOver: (): void => {
                                                setActiveLine([{ name: line.dataLabel2, stroke: lineColor }]);
                                            },
                                            onMouseLeave: (): void => {
                                                setActiveLine([]);
                                            },
                                        }}
                                    />
                                </Fragment>
                            );
                        }

                        let strokeValue: string | undefined = lineColor;
                        let gradientDef: JSX.Element | null = null;

                        // Thresholds (with a numeric `ifAbove`) sorted ascending. The line stroke color is
                        // driven by these: below the lowest threshold the line keeps its own `stroke` color,
                        // and at/above each threshold's `ifAbove` value it takes that threshold's `color`.
                        const sortedThresholds = [...(thresholds ?? [])]
                            .filter((t) => !Number.isNaN(Number(t.ifAbove)))
                            .sort((a, b) => Number(a.ifAbove) - Number(b.ifAbove));

                        // Resolve the stroke color for a single value from the thresholds prop: the color of
                        // the highest threshold whose `ifAbove` the value meets or exceeds, else the base stroke.
                        const getThresholdColor = (value: number): string | undefined => {
                            let color = lineColor;
                            sortedThresholds.forEach((t) => {
                                if (value >= Number(t.ifAbove)) {
                                    color = t.color ?? color;
                                }
                            });
                            return color;
                        };

                        if (sortedThresholds.length > 0) {
                            const lineValues = data
                                .map((item) => item[line.dataKey])
                                .filter((value): value is number => typeof value === 'number');
                            const dataMin = Math.min(...lineValues);
                            const dataMax = Math.max(...lineValues);
                            const range = dataMax - dataMin || 1;
                            const clamp = (value: number): number => Math.max(0, Math.min(1, value));
                            // Sanitize the dataKey for use as an SVG element id. Keys like "Legend 1"
                            // contain spaces/special characters which produce an invalid `url(#id)`
                            // reference, causing the line stroke (the gradient) to not render at all.
                            const safeDataKey = String(line.dataKey).replace(/[^a-zA-Z0-9_-]/g, '-');
                            const gradientId = `lineThresholdGradient-${safeDataKey}`;
                            strokeValue = `url(#${gradientId})`;

                            // Build hard-edged gradient stops from the thresholds (top = dataMax, bottom = dataMin).
                            // Colors run top-to-bottom from the highest threshold color down to the base stroke.
                            const descThresholds = [...sortedThresholds].reverse();
                            const stops: Array<{ offset: number; color?: string }> = [
                                { offset: 0, color: descThresholds[0].color ?? lineColor },
                            ];
                            descThresholds.forEach((t, index) => {
                                const offset = clamp((dataMax - Number(t.ifAbove)) / range);
                                const nextColor =
                                    index + 1 < descThresholds.length
                                        ? (descThresholds[index + 1].color ?? lineColor)
                                        : lineColor;
                                stops.push({ offset, color: t.color ?? lineColor });
                                stops.push({ offset, color: nextColor });
                            });

                            gradientDef = (
                                <defs key={`${gradientId}-defs`}>
                                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                        {stops.map((stop, index) => (
                                            <stop
                                                key={`${gradientId}-stop-${index}`}
                                                offset={stop.offset}
                                                stopColor={stop.color}
                                            />
                                        ))}
                                    </linearGradient>
                                </defs>
                            );
                        }
                        return (
                            <Fragment key={`${line.dataKey}${disable.length}`}>
                                {gradientDef}
                                <Line
                                    key={line.dataKey}
                                    type={lineType ?? 'linear'}
                                    dataKey={line.dataKey}
                                    stroke={strokeValue}
                                    hide={isDisabled}
                                    opacity={isDimmed ? 0.3 : 1}
                                    dot={
                                        dots && {
                                            fill: lineColor,
                                        }
                                    }
                                    strokeWidth={lineStroke}
                                    strokeOpacity={getLineOpacity(line.dataKey)}
                                    animationDuration={chartMotion.duration.dataEntry}
                                    animationEasing={chartMotion.easing.dataEntry}
                                    activeDot={
                                        sortedThresholds.length > 0
                                            ? (dotProps: any): JSX.Element => {
                                                  // Resolve the active dot color from the
                                                  // threshold the hovered value falls into so it
                                                  // matches the line's gradient color at that point.
                                                  const dotValue = dotProps?.payload?.[line.dataKey];
                                                  const fillColor =
                                                      typeof dotValue === 'number'
                                                          ? getThresholdColor(dotValue)
                                                          : lineColor;
                                                  return (
                                                      <Dot
                                                          cx={dotProps.cx}
                                                          cy={dotProps.cy}
                                                          r={5}
                                                          fill={fillColor}
                                                          stroke={theme.palette.background.paper}
                                                          onMouseOver={() => {
                                                              setActiveLine([
                                                                  { dataKey: line.dataKey, stroke: fillColor },
                                                              ]);
                                                          }}
                                                          onMouseLeave={() => {
                                                              setActiveLine([]);
                                                          }}
                                                      />
                                                  );
                                              }
                                            : {
                                                  r: 5,
                                                  fill: lineColor,
                                                  stroke: theme.palette.background.paper,
                                                  onMouseOver: (): void => {
                                                      setActiveLine([{ ...line, stroke: lineColor }]);
                                                  },
                                                  onMouseLeave: (): void => {
                                                      setActiveLine([]);
                                                  },
                                              }
                                    }
                                />
                            </Fragment>
                        );
                    })}
                    {/* Reference lines */}
                    {xReferenceLines?.map((refLine) => (
                        <ReferenceLine
                            key={refLine.value}
                            x={refLine.value}
                            stroke="transparent"
                            label={
                                <CustomRefLabel
                                    pos="x"
                                    size={size}
                                    refLineStyle={refLine.style ?? 'text'}
                                    xRefLabelText={refLine.label}
                                    width="100%"
                                    surfaceColor={surfaceColor}
                                    generatedClasses={generatedClasses}
                                />
                            }
                        />
                    ))}
                    {yReferenceLines?.map((refLine) => (
                        <ReferenceLine
                            key={refLine.value}
                            y={refLine.value}
                            stroke="transparent"
                            label={
                                <CustomRefLabel
                                    pos="y"
                                    size={size}
                                    width="100%"
                                    surfaceColor={surfaceColor}
                                    refLineStyle={refLine.style ?? 'text'}
                                    yRefLabelText={refLine.label}
                                    generatedClasses={generatedClasses}
                                />
                            }
                        />
                    ))}
                </RechartsLineChart>
            </ResponsiveContainer>
        </Box>
    );
};
