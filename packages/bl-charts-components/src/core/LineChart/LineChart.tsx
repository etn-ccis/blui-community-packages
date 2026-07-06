import React, { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import Checkbox from '@mui/material/Checkbox';
import { Box, FormControlLabel, Typography, useTheme } from '@mui/material';
import {
    LineChart as RechartsLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ReferenceArea,
    ResponsiveContainer,
    Dot,
} from 'recharts';
import _ from 'lodash';
import {
    LineChartProps,
    LineChartXChannelValueLabelProps,
    LineChartYChannelValueLabelProps,
    LineChartCustomRefLabelProps,
    LineChartCheckboxLegendProps,
    UnderLayValuesProps,
    FindMinAndMaxYAxisValuesProps,
    LineChartMultiPointTooltipWithHeadingProps,
    MultiPointTooltipWithHeadingEpochProps,
    FindMinAndMaxXAxisValuesPredictionProps,
    UnderLayValuesForTimeDataPredictionProps,
    LineChartCustomLegendProps,
    SinglePointTooltipWithHeadingProps,
} from './types';
import { CheckCircle, Warning, NotificationImportant } from '@mui/icons-material';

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
}: LineChartCustomRefLabelProps): JSX.Element => {
    const theme = useTheme();
    const isDarkMode = theme.palette.mode === 'dark';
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
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [labelText, viewBox?.x, viewBox?.y, viewBox?.width, viewBox?.height]);

    // Text style label: Open Sans SemiBold 14px (Figma "Subtitle 2"), uses the theme text color.
    const textStyle: React.CSSProperties = {
        fontFamily: 'Open Sans',
        fontStyle: 'normal',
        fontWeight: 600,
        fontSize: '14px',
        lineHeight: 'normal',
        fill: lineColor,
    };

    // Tag/chip style label: Open Sans Bold 10px, white, uppercase, 1px letter-spacing (Figma "Label tag").
    const chipTextStyle: React.CSSProperties = {
        fontFamily: 'Open Sans',
        fontStyle: 'normal',
        fontWeight: 700,
        fontSize: '10px',
        lineHeight: '16px',
        letterSpacing: '1px',
        fill: isDarkMode ? '#424E54' : '#FFFFFF',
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
                <rect
                    x={rectX}
                    y={rectY}
                    width={rectW}
                    height={rectH}
                    rx={2}
                    fill={isDarkMode ? '#ffffff' : '#424E54'}
                />
            )}
            <text
                ref={textRef}
                x={chipTextX}
                y={chipTextY}
                dy={isHorizontal ? 4 : 0}
                textAnchor={chipAnchor}
                style={chipTextStyle}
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
const FindMinAndMaxYAxisValues = ({ array, lines }: FindMinAndMaxYAxisValuesProps): { min: number; max: number } => {
    const allValues: number[] = [];
    const linesDataKeyArray = lines.map((item) => item.dataKey);

    array.forEach((item) => {
        linesDataKeyArray.forEach((key) => {
            if (key in item) {
                allValues.push(item[key]);
            }
        });
    });

    return {
        min: Math.min.apply(null, allValues),
        max: Math.max.apply(null, allValues),
    };
};

// UnderLayValues generates dummy values for the underlay. This is used to cut down on the complexity
const UnderLayValues = ({ data }: UnderLayValuesProps): [number, number, string, string] => {
    const dataValues: number[] = [];
    const length = Object.keys(data).length;
    const maxTick = Math.floor(length / 2);
    let verTickOne;
    let verTickTwo;

    for (let i = 0; i < length; i += 1) {
        const currentObject = data[i];
        verTickOne = data[maxTick - 2];
        verTickTwo = data[maxTick + 2];
        Object.keys(currentObject).forEach((key) => {
            if (Object.prototype.hasOwnProperty.call(currentObject, key)) {
                if (typeof currentObject[key] === 'number') {
                    dataValues.push(currentObject[key]);
                }
            }
        });
    }

    const MaxValue = Math.max(...dataValues);
    return [0.75 * MaxValue, 0.93 * MaxValue, verTickOne?.name ?? '', verTickTwo?.name ?? ''];
};

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
// The heading is the x-axis value.
const MultiPointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    lines,
}: LineChartMultiPointTooltipWithHeadingProps): JSX.Element | null => {
    const theme = useTheme();
    // Check for dark mode using multiple methods for compatibility
    const isDarkMode = theme.palette.mode === 'dark';

    // from the matching line's solid stroke instead of the payload color.
    const getDotColor = (dataKey: string | number, fallback?: string): string | undefined =>
        lines?.find((line) => line.dataKey === dataKey)?.stroke ?? fallback;

    if (active && (payload?.length ?? 0) > 0) {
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
            >
                <Typography
                    sx={{
                        fontFamily: 'Open Sans',
                        fontWeight: 600,
                        fontSize: '16px',
                        lineHeight: 'normal',
                        color: theme.palette.text.primary,
                    }}
                >
                    {payload?.[0]?.payload[xAxisKey]}
                </Typography>
                {payload?.map((line, index) => (
                    <Box
                        key={line.color}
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
                            >
                                {payload?.[index]?.name}
                            </Typography>
                        </Box>
                        <ChannelValue
                            key={line.dataKey}
                            value={payload?.[0]?.payload[line.dataKey]}
                            units={yAxisUnit}
                            unitSpace="show"
                            color={theme.palette.text.primary}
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
    lines,
}: SinglePointTooltipWithHeadingProps): JSX.Element | null => {
    const theme = useTheme();
    // Check for dark mode using multiple methods for compatibility
    const isDarkMode = theme.palette.mode === 'dark';

    if (active && (payload?.length ?? 0) > 0 && lines?.length > 0) {
        const hoveredLine = lines.find((line) => (payload ?? []).some((p) => p.dataKey === line.dataKey));
        if (!hoveredLine) return null;
        const hoveredPayload = (payload ?? []).find((p) => p.dataKey === hoveredLine.dataKey);
        if (!hoveredPayload) return null;
        // Use the line's solid stroke for the dot color and fall back to the payload stroke otherwise.
        const dotColor = hoveredLine.stroke ?? hoveredPayload.stroke;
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
            >
                <Typography
                    sx={{
                        fontFamily: 'Open Sans',
                        fontWeight: 600,
                        fontSize: '16px',
                        lineHeight: 'normal',
                        color: theme.palette.text.primary,
                    }}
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
                        <Typography>{hoveredPayload.name}</Typography>
                    </Box>
                    <ChannelValue
                        key={hoveredLine.dataKey}
                        value={hoveredPayload.value}
                        units={yAxisUnit}
                        unitSpace="show"
                        color={theme.palette.text.primary}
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

//----------------------------------------------------------------------------------------------------
//                                        Custom functions for Predictive Line Chart
//----------------------------------------------------------------------------------------------------

// function to iterate through json array and return max
const getMaxPrediction = (arr: Array<Record<string, any>>, prop: string): Record<string, any> | undefined => {
    let max;
    for (let i = 0; i < arr.length; i += 1) {
        if (max === null || max === undefined || parseInt(arr[i][prop], 10) > parseInt(max[prop], 10)) {
            max = arr[i];
        }
    }
    return max;
};

// function to return the highest and lowest value for the XAxis. This is specific to the predictive data format
const FindMinAndMaxXAxisValuesPrediction = ({
    data,
    lines,
    xAxisKey,
}: FindMinAndMaxXAxisValuesPredictionProps): { min: number; max: number } => {
    let min = 0;
    let max = 0;

    if (data) {
        min = data[0][lines[0].dataKey1][0][xAxisKey];
        max = data[0][lines[0].dataKey2][data[0][lines[0].dataKey2].length - 1][xAxisKey];

        data.forEach((lineData, i) => {
            if (min > lineData[lines[i].dataKey1][0][xAxisKey]) {
                min = lineData[lines[i].dataKey1][0][xAxisKey];
            }
            if (max < lineData[lines[i].dataKey2][lineData[lines[0].dataKey2].length - 1][xAxisKey]) {
                max = lineData[lines[i].dataKey2][lineData[lines[0].dataKey2].length - 1][xAxisKey];
            }
        });
    }
    return { min, max };
};

// function to return dummy values for underlay with epoch type x axis
const UnderLayValuesForTimeDataPrediction = ({
    data,
    dataKey1,
    dataKey2,
    yAxisKey,
    xAxisKey,
}: UnderLayValuesForTimeDataPredictionProps): [number, number, string | number, string | number] => {
    let globalMax = 0;
    let startOfRange;
    let endOfRange;
    for (let i = 0; i < data.length; i += 1) {
        const { [dataKey1]: actual } = data[i];
        const { [dataKey2]: predict } = data[i];
        const maxActual = getMaxPrediction(actual, yAxisKey);
        const maxForecast = getMaxPrediction(predict, yAxisKey);
        globalMax = Math.max(globalMax, maxActual?.[yAxisKey] ?? 0, maxForecast?.[yAxisKey] ?? 0);
        startOfRange = actual[Math.floor(actual.length / 3)][xAxisKey];
        endOfRange = predict[Math.floor(predict.length * 0.66)][xAxisKey];
    }
    return [0.75 * globalMax, 0.96 * globalMax, startOfRange, endOfRange];
};

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
// For predictive data each series is split into a measured and a forecast <Line>, each with its own
// data array, so recharts' merged tooltip payload is unreliable. Instead the value for every series
// is looked up directly from the source data at the hovered x, which makes the tooltip render on
// every dot with the correct heading and values.
const MultiPointTooltipWithHeadingEpoch = ({
    active,
    payload,
    label,
    xAxisKey,
    yAxisKey,
    yAxisUnit,
    data,
    lines,
    disable,
}: MultiPointTooltipWithHeadingEpochProps): JSX.Element | null => {
    const theme = useTheme();
    // Check for dark mode using multiple methods for compatibility
    const isDarkMode = theme.palette.mode === 'dark';

    // Active x-axis value: prefer recharts' label, fall back to any hovered point's x.
    const activeX = label ?? (payload ?? []).find((p) => p?.payload?.[xAxisKey] != null)?.payload?.[xAxisKey];

    if (!active || activeX === undefined || activeX === null) return null;

    // Build one row per measured/forecast segment that actually has a point at the hovered x.
    const rows: Array<{ key: string; name: string; color?: string; value: number }> = [];
    (lines ?? []).forEach((line, index) => {
        if (_.includes(disable, line.dataKey)) return;
        const seriesData = data?.[index];
        if (!seriesData) return;

        const measuredPoint = (seriesData[line.dataKey1] ?? []).find((point: any) => point?.[xAxisKey] === activeX);
        if (measuredPoint) {
            rows.push({
                key: `${line.dataLabel1}-${index}`,
                name: line.dataLabel1,
                color: line.stroke,
                value: measuredPoint[yAxisKey],
            });
        }

        const forecastPoint = (seriesData[line.dataKey2] ?? []).find((point: any) => point?.[xAxisKey] === activeX);
        if (forecastPoint) {
            rows.push({
                key: `${line.dataLabel2}-${index}`,
                name: line.dataLabel2,
                color: line.stroke,
                value: forecastPoint[yAxisKey],
            });
        }
    });

    if (rows.length === 0) return null;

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
        >
            <Typography
                sx={{
                    fontFamily: 'Open Sans',
                    fontWeight: 600,
                    fontSize: '16px',
                    lineHeight: 'normal',
                    color: theme.palette.text.primary,
                }}
            >
                {activeX}
            </Typography>
            {rows.map((row) => (
                <Box
                    key={row.key}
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
                                backgroundColor: row.color,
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
                        >
                            {row.name}
                        </Typography>
                    </Box>
                    <ChannelValue
                        key={row.key}
                        value={row.value}
                        units={yAxisUnit}
                        unitSpace="show"
                        color={theme.palette.text.primary}
                        placeholder={undefined}
                        onPointerEnterCapture={undefined}
                        onPointerLeaveCapture={undefined}
                    />
                </Box>
            ))}
        </Box>
    );
};

const CircleLegend = ({ payload }: LineChartCustomLegendProps): JSX.Element => (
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

// handleLegendClick, handleLegendChange, and CheckboxLegend all work together.
// The click/change handlers are used within CheckboxLegend to create an interactive legend.
const handleLegendClick = (
    dataKey: string,
    disable: string[],
    setDisable: React.Dispatch<React.SetStateAction<string[]>>
): void => {
    if (_.includes(disable, dataKey)) {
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
}: LineChartCheckboxLegendProps & {
    checked: boolean[];
}): JSX.Element => {
    const theme = useTheme();
    return (
        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px', paddingBottom: '16px' }}>
            {payload.map((entry, index) => {
                const { dataKey, color } = entry;
                return (
                    <FormControlLabel
                        key={dataKey}
                        control={
                            <Checkbox
                                checked={checked[index]}
                                name={dataKey}
                                sx={{
                                    color,
                                    '&.Mui-checked': {
                                        color,
                                    },
                                    '&:hover': {
                                        backgroundColor: 'transparent',
                                    },
                                }}
                                onClick={() => {
                                    handleLegendClick(dataKey, disable, setDisable);
                                    handleLegendChange?.(index);
                                }}
                                value={dataKey}
                            />
                        }
                        label={dataKey}
                        sx={{ color: theme?.palette.text.primary }}
                    />
                );
            })}
        </Box>
    );
};

// Create custom x axis tick with units.  Uses the BLUI channel value style
const XChannelValueLabel = ({
    x,
    y,
    payload,
    channelFont,
    index,
    visibleTicksCount,
}: LineChartXChannelValueLabelProps): JSX.Element => {
    const boxWidth = 100;
    // Align the first and last labels flush with the x-axis line endpoints (per the Figma design):
    // the first tick's label is left-aligned to the start of the axis, and the last tick's label is
    // right-aligned to the end of the axis so neither overflows past the chart's boundaries.
    const isFirst = index === 0;
    const isLast = typeof visibleTicksCount === 'number' && index === visibleTicksCount - 1;
    const boxX = isLast ? x - boxWidth : isFirst ? x : x - 12;

    return (
        <foreignObject x={boxX} y={y} width={`${boxWidth}px`} height="30px">
            <Box sx={{ display: 'flex', justifyContent: isLast ? 'flex-end' : 'flex-start', width: '100%' }}>
                <ChannelValue
                    value={payload.value}
                    fontSize={channelFont}
                    unitSpace="show"
                    justifyContent={isLast ? 'flex-end' : 'flex-start'}
                    flexWrap="wrap"
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </Box>
        </foreignObject>
    );
};

// Create custom y axis tick with units.  Uses the BLUI channel value style
const YChannelValueLabel = ({ y, payload, yAxisUnit, channelFont }: LineChartYChannelValueLabelProps): JSX.Element => {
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
            >
                <ChannelValue
                    value={payload.value}
                    units={yAxisUnit}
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
        lineType = 'linear',
        xAxisKey,
        xAxisInterval,
        data,
        yAxisUnit,
        tooltipType = 'none',
        dots = false,
        legendType = 'none',
        size = 'medium',
        yAxisKey,
        underlays,
        xRefLineValue,
        xRefLabelText,
        yRefLineValue,
        yRefLineStyle = 'text',
        xRefLineStyle = 'text',
        yRefLabelText,
        thresholdOne,
        thresholdTwo,
        startOfRange,
        endOfRange,
        useMinMaxDomain = false,
        thresholdOneIcon,
        thresholdTwoIcon,
        criticalRangeIcon,
        chartWidth,
        thresholds,
    } = props;

    const theme = useTheme();
    const channelFont = size === 'large' ? 16 : size === 'medium' ? 14 : 12;

    const isPredictiveData = type === 'predictive' && data[0]?.[lines[0].dataKey1]?.[0]?.[xAxisKey] !== undefined;
    const [disable, setDisable] = useState<string[]>([]);
    const [activeLine, setActiveLine] = useState<Array<{ dataKey: string; stroke?: string }>>([]);
    const lineStroke = Number(size === 'large' ? 3 : size === 'medium' ? 2 : 1);
    const wrapperRef = useRef();
    const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;
    const [checked, setChecked] = useState(lines.map(() => true));

    // Detect the chart's actual surface color by walking up from the container to the first ancestor
    // with an opaque background. Reference line labels paint this color behind themselves so they read
    // as a clean gap in the reference/data lines on any background (per the Figma design).
    const [surfaceColor, setSurfaceColor] = useState<string | undefined>(undefined);
    useLayoutEffect(() => {
        const findSurfaceColor = (element: any): string | undefined => {
            let node: any = element;
            while (node && node.ownerDocument) {
                const view = node.ownerDocument.defaultView;
                const bg: string = view ? view.getComputedStyle(node).backgroundColor : '';
                if (bg && bg !== 'transparent' && !/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(bg)) {
                    return bg;
                }
                node = node.parentElement;
            }
            return undefined;
        };
        setSurfaceColor(findSurfaceColor(wrapperRef.current));
    }, [theme.palette.mode]);

    const tooltipon: JSX.Element | null = ((): JSX.Element | null => {
        if (tooltipType === 'none') return null;

        if (isPredictiveData) {
            // For predictive data, look values up from the source data at the hovered x so the
            // tooltip renders on every dot regardless of recharts' merged-payload alignment.
            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={
                        <MultiPointTooltipWithHeadingEpoch
                            xAxisKey={xAxisKey}
                            yAxisKey={yAxisKey}
                            yAxisUnit={yAxisUnit ?? ''}
                            data={data}
                            lines={lines}
                            disable={disable}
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

        // For non-predictive data, use the appropriate tooltip based on tooltipType
        if (tooltipType === 'single') {
            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={
                        <SinglePointTooltipWithHeading
                            xAxisKey={xAxisKey}
                            yAxisUnit={yAxisUnit ?? ''}
                            lines={activeLine}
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

        if (tooltipType === 'multi') {
            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={
                        <MultiPointTooltipWithHeading xAxisKey={xAxisKey} yAxisUnit={yAxisUnit ?? ''} lines={lines} />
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

    const lowestValue = isPredictiveData
        ? FindMinAndMaxXAxisValuesPrediction({ data, lines, xAxisKey }).min
        : FindMinAndMaxYAxisValues({ array: data, lines }).min;

    const highestValue = isPredictiveData
        ? FindMinAndMaxXAxisValuesPrediction({ data, lines, xAxisKey }).max
        : FindMinAndMaxYAxisValues({ array: data, lines }).max;

    const [calculatedThresholdOne, calculatedThresholdTwo, calculatedStartOfRange, calculatedEndOfRange] =
        isPredictiveData
            ? UnderLayValuesForTimeDataPrediction({
                  data,
                  dataKey1: lines[0]?.dataKey1,
                  dataKey2: lines[0]?.dataKey2,
                  yAxisKey,
                  xAxisKey,
              })
            : UnderLayValues({ data });

    // Use props if provided, otherwise use calculated values
    const ThresholdOne = thresholdOne ?? calculatedThresholdOne;
    const ThresholdTwo = thresholdTwo ?? calculatedThresholdTwo;
    const StartOfRange = startOfRange ?? calculatedStartOfRange;
    const EndOfRange = endOfRange ?? calculatedEndOfRange;

    // let tickArraySmall: number[] = [];
    // let tickArrayMedium: number[] = [];
    // let tickArrayLarge: number[] = [];

    // if (type === 'predictive') {
    //     tickArraySmall = [
    //         data[0][lines[0].dataKey1][0][xAxisKey],
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 8 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 16 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 23 * 3600,
    //     ];
    //     tickArrayMedium = [
    //         data[0][lines[0].dataKey1][0][xAxisKey],
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 4 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 8 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 12 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 16 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 20 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 24 * 3600,
    //     ];
    //     tickArrayLarge = [
    //         data[0][lines[0].dataKey1][0][xAxisKey],
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 2 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 4 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 6 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 8 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 10 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 12 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 14 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 16 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 18 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 20 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 22 * 3600,
    //         data[0][lines[0].dataKey1][0][xAxisKey] + 24 * 3600,
    //     ];
    // }

    // const [dotsChanged, setDotsChanged] = useState(0);
    // useEffect(() => {
    //     setDotsChanged((prevDotsChanged) => prevDotsChanged + 1);
    // }, [dots]);

    const legendPayload = lines?.map((line) => ({
        dataKey: line.dataKey,
        color: line.stroke ?? '',
        value: 'dataLabel' in line ? (line.dataLabel ?? line.dataKey) : line.dataKey,
    }));

    const handleLegendChange = (index: number): void => {
        setChecked((prevChecked) => {
            const newStateCheck = [...prevChecked];
            newStateCheck[index] = !prevChecked[index];
            return newStateCheck;
        });
    };

    return (
        <Box
            className={`${size}Axis`}
            ref={wrapperRef}
            sx={{
                maxWidth: chartWidth ?? (size === 'large' ? '1080px' : size === 'medium' ? '540px' : '440px'),
            }}
        >
            {legendType &&
                (legendType === 'standard' ? (
                    <CircleLegend payload={legendPayload} />
                ) : (
                    legendType === 'interactive' && (
                        <CheckboxLegend
                            payload={legendPayload}
                            disable={disable}
                            setDisable={setDisable}
                            checked={checked}
                            handleLegendChange={handleLegendChange}
                        />
                    )
                ))}
            <ResponsiveContainer height={maxHeight}>
                <RechartsLineChart
                    data={data}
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
                        // For predictive (time/numeric) data the x-axis has many densely packed values, so treat it
                        // as a numeric axis and let recharts auto-thin the ticks based on the available width to
                        // avoid label overlap. Standard (categorical) charts keep their existing behaviour.
                        // type={isPredictiveData ? 'number' : undefined}
                        scale={isPredictiveData ? 'auto' : undefined}
                        // domain={isPredictiveData ? [lowestValue, highestValue] : undefined}
                        interval={xAxisInterval ?? (isPredictiveData ? 'preserveStartEnd' : 0)}
                        minTickGap={isPredictiveData ? 60 : undefined}
                        tick={<XChannelValueLabel channelFont={channelFont} x={0} y={0} payload={undefined} />}
                        strokeDasharray={
                            data.some((item) => lines.some((line) => item[line.dataKey] < 0)) ? '3 3' : undefined
                        }
                        axisLine={false}
                    />
                    <YAxis
                        tickLine={false}
                        tickMargin={10}
                        interval={0}
                        tick={(tickProps) => (
                            <YChannelValueLabel {...tickProps} yAxisUnit={yAxisUnit ?? ''} channelFont={channelFont} />
                        )}
                        {...(useMinMaxDomain && {
                            domain: [
                                FindMinAndMaxYAxisValues({ array: data, lines }).min,
                                FindMinAndMaxYAxisValues({ array: data, lines }).max,
                            ],
                        })}
                        axisLine={false}
                    />
                    {tooltipon}
                    {underlays === 'horizontal' ? (
                        <>
                            <ReferenceArea
                                fill="#CA3C3D1A"
                                fillOpacity="1"
                                y1={ThresholdTwo}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#CA3C3D',
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {criticalRangeIcon ?? <NotificationImportant fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                            <ReferenceArea
                                fill="#F0CB2F1A"
                                fillOpacity="1"
                                y1={ThresholdOne}
                                y2={ThresholdTwo}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#F0CB2F',
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {thresholdTwoIcon ?? <Warning fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                            <ReferenceArea
                                fill="#39B6201A"
                                fillOpacity="1"
                                y2={ThresholdOne}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#39B620',
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {thresholdOneIcon ?? <CheckCircle fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                        </>
                    ) : underlays === 'vertical' ? (
                        <>
                            <ReferenceArea
                                fill="rgba(85, 144, 239, 0.10)"
                                fillOpacity="1"
                                x2={StartOfRange}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#005EB8',
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {criticalRangeIcon ?? <NotificationImportant fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                            <ReferenceArea
                                fill="rgba(242, 183, 65, 0.10)"
                                fillOpacity="1"
                                x1={StartOfRange}
                                x2={EndOfRange}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#F0A920',
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {thresholdTwoIcon ?? <Warning fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                            <ReferenceArea
                                fill="rgba(85, 144, 239, 0.10)"
                                fillOpacity="1"
                                x1={EndOfRange}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#005EB8',
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {thresholdOneIcon ?? <CheckCircle fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                        </>
                    ) : null}
                    {lines
                        .filter((line) => !_.includes(disable, line.dataKey))
                        .map((line) => {
                            if (isPredictiveData && 'dataKey1' in line && 'dataKey2' in line) {
                                // Use the line's original index so the correct data element is read even
                                // when earlier lines have been filtered out via the interactive legend.
                                const originalIndex = lines.indexOf(line);
                                const { [line.dataKey1]: actual, [line.dataKey2]: predict } = data[originalIndex];
                                return (
                                    <Fragment key={`${line.dataLabel1}-${line.dataLabel2}`}>
                                        <Line
                                            type="monotone"
                                            key={`${line.dataLabel1}`}
                                            name={line.dataLabel1}
                                            data={actual}
                                            dataKey={yAxisKey}
                                            stroke={line.stroke}
                                            dot={
                                                dots && {
                                                    fill: line.stroke,
                                                }
                                            }
                                            strokeWidth={lineStroke}
                                            activeDot={{
                                                r: 5,
                                                fill: line.stroke,
                                                stroke: theme.palette.background.paper,
                                                onMouseOver: (): void => {
                                                    setActiveLine([line]);
                                                },
                                                onMouseLeave: (): void => {
                                                    setActiveLine([]);
                                                },
                                            }}
                                        />
                                        <Line
                                            name={line.dataLabel2}
                                            key={`${line.dataLabel2}`}
                                            type="monotone"
                                            data={predict}
                                            dataKey={yAxisKey}
                                            stroke={line.stroke}
                                            dot={
                                                dots && {
                                                    fill: line.stroke,
                                                }
                                            }
                                            strokeDasharray="3 3"
                                            strokeWidth={lineStroke}
                                            activeDot={{
                                                r: 5,
                                                fill: line.stroke,
                                                stroke: theme.palette.background.paper,
                                                onMouseOver: (): void => {
                                                    setActiveLine([line]);
                                                },
                                                onMouseLeave: (): void => {
                                                    setActiveLine([]);
                                                },
                                            }}
                                        />
                                    </Fragment>
                                );
                            }

                            let strokeValue: string | undefined = line.stroke;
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
                                let color = line.stroke;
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
                                    { offset: 0, color: descThresholds[0].color ?? line.stroke },
                                ];
                                descThresholds.forEach((t, index) => {
                                    const offset = clamp((dataMax - Number(t.ifAbove)) / range);
                                    const nextColor =
                                        index + 1 < descThresholds.length
                                            ? (descThresholds[index + 1].color ?? line.stroke)
                                            : line.stroke;
                                    stops.push({ offset, color: t.color ?? line.stroke });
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
                                        type={lineType}
                                        dataKey={line.dataKey}
                                        stroke={strokeValue}
                                        dot={
                                            dots && {
                                                fill: line.stroke,
                                            }
                                        }
                                        strokeWidth={lineStroke}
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
                                                              : line.stroke;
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
                                                      fill: line.stroke,
                                                      stroke: theme.palette.background.paper,
                                                      onMouseOver: (): void => {
                                                          setActiveLine([line]);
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
                    {thresholds?.map((threshold) => (
                        <Fragment key={threshold.ifAbove}>
                            <ReferenceLine
                                key={threshold.ifAbove}
                                y={threshold.ifAbove}
                                stroke="transparent"
                                label={
                                    <CustomRefLabel
                                        pos="y"
                                        size={size}
                                        refLineStyle={threshold.yRefLineStyle ?? 'text'}
                                        yRefLabelText={threshold.yRefLabelText}
                                        width="100%"
                                        surfaceColor={surfaceColor}
                                    />
                                }
                            />
                            <ReferenceLine
                                key={threshold.ifAbove}
                                x={threshold.ifAbove}
                                stroke="transparent"
                                label={
                                    <CustomRefLabel
                                        pos="x"
                                        size={size}
                                        refLineStyle={threshold.xRefLineStyle ?? 'text'}
                                        xRefLabelText={threshold.xRefLabelText}
                                        width="100%"
                                        surfaceColor={surfaceColor}
                                    />
                                }
                            />
                        </Fragment>
                    ))}
                </RechartsLineChart>
            </ResponsiveContainer>
        </Box>
    );
};
