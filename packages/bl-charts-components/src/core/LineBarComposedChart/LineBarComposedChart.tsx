import React, { useEffect, useRef, useState } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import { Box, Typography, Checkbox, useTheme, unstable_composeClasses as composeClasses } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import {
    ComposedChart,
    Bar,
    Line,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ResponsiveContainer,
} from 'recharts';
import _ from 'lodash';
import {
    LineBarComposedChartProps,
    LineBarComposedChartLine,
    LineBarComposedChartBar,
    LineBarComposedChartThreshold,
} from './types';
import {
    LineBarComposedChartClassKey,
    LineBarComposedChartClasses,
    getLineBarComposedChartUtilityClass,
} from './LineBarComposedChartClasses';
import { dataVisLightColors, dataVisDarkColors, dataVisUnderlay } from '../../tokens';
import { ThresholdIcon } from '../../components/ThresholdIcon/ThresholdIcon';
import { renderChartUnderlay } from '../../components';

const useUtilityClasses = (ownerState: {
    classes?: LineBarComposedChartClasses;
}): Record<LineBarComposedChartClassKey, string> => {
    const { classes } = ownerState;

    const slots = {
        root: ['root'],
        chartContainer: ['chartContainer'],
        legend: ['legend'],
        legendItem: ['legendItem'],
        legendLabel: ['legendLabel'],
    };

    return composeClasses(slots, getLineBarComposedChartUtilityClass, classes);
};

//----------------------------------------------------------------------------------------------------
//                                       Helper Functions
//----------------------------------------------------------------------------------------------------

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
    isHorizontal: boolean
): string => {
    const r = Math.min(radius, width / 2, height / 2);
    if (isHorizontal) {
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

//----------------------------------------------------------------------------------------------------
//                                       Custom Bar Shape
//----------------------------------------------------------------------------------------------------

type ThresholdBarShapeProps = {
    x: number;
    y: number;
    width: number;
    height: number;
    fill: string;
    thresholds?: LineBarComposedChartThreshold[];
    value: number;
    stackStartValue?: number;
    stackEndValue?: number;
    radius?: [number, number, number, number];
    isHorizontal?: boolean;
    strokeWidth?: number;
};

const ThresholdBarShape = (props: ThresholdBarShapeProps): JSX.Element => {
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

    const topRadius = isHorizontal ? radius?.[1] || 0 : radius?.[0] || 0;
    const gap = strokeWidth || 0;
    const adjustedHeight = isHorizontal ? height : Math.max(0, height - gap);
    const adjustedWidth = isHorizontal ? Math.max(0, width - gap) : width;
    const adjustedY = isHorizontal ? y : y + gap;

    const numericValue = Number(value);
    const sortedThresholds = [...(thresholds ?? [])]
        .filter((item) => !Number.isNaN(Number(item.ifAbove)))
        .sort((a, b) => Number(a.ifAbove) - Number(b.ifAbove));

    if (sortedThresholds.length === 0 || Number.isNaN(numericValue)) {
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
                d={getRoundedRectPath(x, adjustedY, adjustedWidth, adjustedHeight, topRadius, isHorizontal ?? false)}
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
                x={x}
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
                d={getRoundedRectPath(x, adjustedY, adjustedWidth, adjustedHeight, topRadius, isHorizontal ?? false)}
                fill={fill}
                style={{ cursor: 'pointer' }}
            />
        );
    }

    if (isHorizontal) {
        return (
            <g style={{ cursor: 'pointer' }}>
                {mergedSegments.map((segment, index) => {
                    const segmentX = x + ((segment.start - barStart) / totalSpan) * adjustedWidth;
                    const segmentWidth = ((segment.end - segment.start) / totalSpan) * adjustedWidth;
                    const isTerminalSegment = index === mergedSegments.length - 1;

                    if (isTerminalSegment && topRadius !== 0) {
                        return (
                            <path
                                key={`segment-${index}`}
                                d={getRoundedRectPath(segmentX, y, segmentWidth, height, topRadius, true)}
                                fill={segment.color}
                            />
                        );
                    }

                    return (
                        <rect
                            key={`segment-${index}`}
                            x={segmentX}
                            y={y}
                            width={segmentWidth}
                            height={height}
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

                if (isTerminalSegment && topRadius !== 0) {
                    return (
                        <path
                            key={`segment-${index}`}
                            d={getRoundedRectPath(x, segmentY, width, segmentHeight, topRadius, false)}
                            fill={segment.color}
                        />
                    );
                }

                return (
                    <rect
                        key={`segment-${index}`}
                        x={x}
                        y={segmentY}
                        width={width}
                        height={segmentHeight}
                        fill={segment.color}
                    />
                );
            })}
        </g>
    );
};

//----------------------------------------------------------------------------------------------------
//                                       Legend Components
//----------------------------------------------------------------------------------------------------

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

type LegendPayloadItem = {
    dataKey: string;
    color: string;
    value: string;
    icon?: React.ReactNode;
};

type CheckboxLegendProps = {
    payload: LegendPayloadItem[];
    disable: string[];
    setDisable: React.Dispatch<React.SetStateAction<string[]>>;
    checked: boolean[];
    handleLegendChange: (index: number) => void;
};

const CheckboxLegend = ({
    payload,
    disable,
    checked,
    handleLegendChange,
    setDisable,
    generatedClasses,
}: CheckboxLegendProps & {
    generatedClasses: Record<LineBarComposedChartClassKey, string>;
}): JSX.Element => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingBottom: '30px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry, index) => {
            const { dataKey, color, icon } = entry;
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
                        sx={{
                            color,
                            '&.Mui-checked': {
                                color: color,
                            },
                            '&:hover': {
                                backgroundColor: 'transparent',
                            },
                        }}
                        onClick={() => {
                            handleLegendClick(dataKey, disable, setDisable);
                            handleLegendChange(index);
                        }}
                    />
                    {icon ? (
                        <Box
                            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '8px' }}
                        >
                            {icon}
                        </Box>
                    ) : null}
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }} className={generatedClasses.legendLabel}>
                        {dataKey}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);

type CircleLegendProps = {
    payload: LegendPayloadItem[];
};

const CircleLegend = ({
    payload,
    generatedClasses,
}: CircleLegendProps & {
    generatedClasses: Record<LineBarComposedChartClassKey, string>;
}): JSX.Element => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry) => {
            const { dataKey, color, icon } = entry;
            return (
                <Box
                    key={dataKey}
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '8px',
                    }}
                    className={generatedClasses.legendItem}
                >
                    {icon ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</Box>
                    ) : (
                        <Box
                            sx={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                backgroundColor: color,
                            }}
                        />
                    )}
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }} className={generatedClasses.legendLabel}>
                        {dataKey}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);

//----------------------------------------------------------------------------------------------------
//                                       Axis Label Components
//----------------------------------------------------------------------------------------------------

type XChannelValueLabelProps = {
    x: number;
    y: number;
    payload: { value: string | number };
    channelFont: number;
};

const XChannelValueLabel = ({ x, y, payload, channelFont }: XChannelValueLabelProps): JSX.Element => (
    <foreignObject x={x - 12} y={y} width="100px" height="417px">
        <ChannelValue
            value={payload.value}
            fontSize={channelFont}
            unitSpace="show"
            placeholder={undefined}
            onPointerEnterCapture={undefined}
            onPointerLeaveCapture={undefined}
        />
    </foreignObject>
);

type YChannelValueLabelProps = {
    y: number;
    payload: { value: string | number };
    yAxisUnit?: string;
    yAxisUnitPrefix?: boolean;
    channelFont: number;
};

const YChannelValueLabel = ({
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    channelFont,
}: YChannelValueLabelProps): JSX.Element => {
    const numY = typeof y === 'number' ? y : Number(y);
    const labelHeight = 20;
    const ypos = numY - labelHeight / 2;

    return (
        <foreignObject x="0" y={ypos} width="80px" height={`${labelHeight}px`}>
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

type YChannelValueLabelRightProps = {
    x: number;
    y: number;
    payload: { value: string | number };
    yAxisUnit?: string;
    yAxisUnitPrefix?: boolean;
    unitPrefix?: string;
    unitSuffix?: string;
    channelFont: number;
};

const YChannelValueLabelRight = ({
    x,
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    unitPrefix,
    unitSuffix,
    channelFont,
}: YChannelValueLabelRightProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);
    const labelHeight = 20;
    const ypos = numY - labelHeight / 2;
    const prefix = unitPrefix || '';
    const suffix = unitSuffix || '';
    const unitText = yAxisUnit || '';
    const valueText = `${prefix}${payload.value}${suffix}`;
    const formattedLabel = yAxisUnitPrefix
        ? `${unitText ? `${unitText} ` : ''}${valueText}`
        : `${valueText}${unitText ? ` ${unitText}` : ''}`;

    return (
        <foreignObject x={numX + 5} y={ypos} width="60px" height={`${labelHeight}px`}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                }}
            >
                {unitPrefix || unitSuffix ? (
                    <Typography
                        sx={{
                            fontSize: channelFont,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }}
                    >
                        {formattedLabel}
                    </Typography>
                ) : (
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
                )}
            </Box>
        </foreignObject>
    );
};

type HorizontalXValueLabelProps = {
    x: number;
    y: number;
    payload: { value: string | number };
    yAxisUnit?: string;
    yAxisUnitPrefix?: boolean;
    channelFont: number;
};

const HorizontalXValueLabel = ({
    x,
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    channelFont,
}: HorizontalXValueLabelProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);

    return (
        <foreignObject x={numX - 30} y={numY} width="80px" height="30px">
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
        </foreignObject>
    );
};

type HorizontalYCategoryLabelProps = {
    x: number;
    y: number;
    payload: { value: string | number };
    channelFont: number;
};

const HorizontalYCategoryLabel = ({ x, y, payload, channelFont }: HorizontalYCategoryLabelProps): JSX.Element => (
    <foreignObject x={x - 140} y={y - 10} width="140px" height="30px">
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

//----------------------------------------------------------------------------------------------------
//                                       Tooltip Component
//----------------------------------------------------------------------------------------------------

type MultiPointTooltipProps = {
    active?: boolean;
    payload?: any[];
    xAxisKey: string;
    yAxisUnit: string;
    yAxisUnitPrefix?: boolean;
    showRightYAxis?: boolean;
    lines?: LineBarComposedChartLine[];
    bars?: LineBarComposedChartBar[];
};

const MultiPointTooltip = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    yAxisUnitPrefix,
    lines = [],
    bars = [],
}: MultiPointTooltipProps): JSX.Element | null => {
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';

    if (active && payload && payload.length > 0) {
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
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '20px',
                    color: theme.palette.text.primary,
                }}
            >
                <Box sx={{ fontWeight: 600, fontSize: '16px' }}>{payload[0]?.payload?.[xAxisKey]}</Box>
                {payload.map((line) => {
                    // Find which series (bar or line) this payload belongs to
                    const barMatch = bars.find((b) => b.dataKey === line.dataKey);
                    const lineMatch = lines.find((l) => l.dataKey === line.dataKey);

                    // Determine unit and prefix/suffix: use per-line/bar values if available, otherwise use axis values
                    let unitForItem = yAxisUnit;
                    let unitPrefixForItem = '';
                    let suffixForItem = '';
                    const isRightAxis =
                        barMatch?.yAxisId?.toString().startsWith('right') ||
                        lineMatch?.yAxisId?.toString().startsWith('right');

                    if (isRightAxis) {
                        unitForItem = lineMatch?.unit || barMatch?.unit || yAxisUnit;
                        unitPrefixForItem = lineMatch?.unitPrefix || barMatch?.unitPrefix || '';
                        suffixForItem = lineMatch?.unitSuffix || barMatch?.unitSuffix || '';
                    } else if (lineMatch?.unit) {
                        unitForItem = lineMatch.unit;
                        unitPrefixForItem = lineMatch.unitPrefix || '';
                        suffixForItem = lineMatch.unitSuffix || '';
                    } else if (barMatch?.unit) {
                        unitForItem = barMatch.unit;
                        unitPrefixForItem = barMatch.unitPrefix || '';
                        suffixForItem = barMatch.unitSuffix || '';
                    }

                    const formattedUnit = `${unitPrefixForItem}${unitForItem || ''}${suffixForItem}`;
                    const usePrefixForItem = !unitPrefixForItem && Boolean(yAxisUnitPrefix);

                    return (
                        <Box key={line.dataKey} sx={{ display: 'flex', flexDirection: 'row', padding: '5px 0px' }}>
                            {lineMatch ? (
                                <ThresholdIcon color={line.color || theme.palette.text.primary} />
                            ) : (
                                <Box
                                    sx={{
                                        display: 'flex',
                                        width: '14px',
                                        height: '14px',
                                        backgroundColor: line.color || theme.palette.text.primary,
                                        borderRadius: '50%',
                                    }}
                                />
                            )}
                            <Box
                                sx={{
                                    left: '10px',
                                    bottom: '3px',
                                    position: 'relative',
                                }}
                            >
                                {line.name}
                            </Box>
                            <Box
                                sx={{
                                    paddingLeft: '50px',
                                    bottom: '3px',
                                    position: 'relative',
                                    float: 'right',
                                    marginLeft: 'auto',
                                    marginRight: 0,
                                }}
                            >
                                <ChannelValue
                                    value={payload[0]?.payload?.[line.dataKey]}
                                    prefix={usePrefixForItem}
                                    units={formattedUnit || undefined}
                                    unitSpace="show"
                                    color={theme.palette.text.primary}
                                    placeholder={undefined}
                                    onPointerEnterCapture={undefined}
                                    onPointerLeaveCapture={undefined}
                                />
                            </Box>
                        </Box>
                    );
                })}
            </Box>
        );
    }
    return null;
};

//----------------------------------------------------------------------------------------------------
//                                       Reference Line Label Component
//----------------------------------------------------------------------------------------------------

type CustomRefLabelProps = {
    refLineStyle?: 'text' | 'chip';
    pos: 'x' | 'y';
    viewBox?: { x: number; y: number; width: number; height: number };
    yRefLabelText?: string;
    xRefLabelText?: string;
    isOutside?: boolean;
    size?: 'small' | 'medium' | 'large';
    labelStyle?: React.CSSProperties;
    backgroundStyle?: {
        fill?: string;
        fillOpacity?: number;
        stroke?: string;
        strokeWidth?: number;
        strokeOpacity?: number;
        rx?: number;
        ry?: number;
        width?: number;
        height?: number;
    };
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
    // `theme.vars.palette` resolves colors to the active color scheme via
    // `var(--mui-palette-*)`; `theme.palette` is always the default (light) scheme.
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };

    const textRef = useRef<SVGTextElement | null>(null);
    const [textBox, setTextBox] = useState<{ x: number; y: number; width: number; height: number } | null>(null);

    // Default viewBox values if not provided
    const vb = viewBox ?? { x: 0, y: 0, width: 0, height: 0 };

    // Keep labels close to the chart edge with a tighter right-side offset.
    const yLabelX = isOutside ? vb.width + 60 : vb.width + 70;

    const positionRef = (): number => {
        if (isOutside) {
            return vb.width + 60;
        }
        return vb.width + 70;
    };

    // Calculate dynamic chip width based on text length
    const labelText = pos === 'y' ? yRefLabelText : xRefLabelText;
    const textLength = labelText?.length || 0;
    // Max characters before truncation (approximately 100 chars fits in ~612px)
    const maxChars = 100;
    // Truncate text with ellipsis if too long
    const displayText = labelText && textLength > maxChars ? `${labelText.slice(0, maxChars - 1)}…` : labelText;

    // Measure text bounding box for chip variant (matching BarChart behavior)
    useEffect(() => {
        const node = textRef.current as unknown as {
            getBBox?: () => { x: number; y: number; width: number; height: number };
        } | null;
        if (node?.getBBox) {
            const box = node.getBBox();
            setTextBox({ x: box.x, y: box.y, width: box.width, height: box.height });
        }
    }, [labelText, vb.x, vb.y, vb.width, vb.height, refLineStyle]);

    const chipTextStyle: React.CSSProperties = {
        fontFamily: 'Open Sans',
        fontStyle: 'normal',
        fontWeight: 700,
        fontSize: '10px',
        lineHeight: '16px',
        letterSpacing: '1px',
        fill: theme.palette.background.paper,
    };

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

//----------------------------------------------------------------------------------------------------
//                                       Main LineBarComposedChart Component
//----------------------------------------------------------------------------------------------------

export const LineBarComposedChart: React.FC<LineBarComposedChartProps> = (props) => {
    const {
        bars,
        lines,
        xAxisKey,
        data,
        yAxisUnit,
        yAxisUnitPrefix,
        tooltip,
        size = 'medium',
        xReferenceLines: xReferenceLinesProp,
        yReferenceLines: yReferenceLinesProp,
        thresholds: thresholdsProp,
        isThreshold = false,
        legendType = 'standard',
        threshold,
        thresholdColor = dataVisUnderlay.danger,
        underlay,
        barGap = 4,
        barSize = 24,
        showRightYAxis = true,
        sx,
        style,
        classes,
    } = props;
    const generatedClasses = useUtilityClasses({ classes });

    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;
    const isHorizontal = false;
    const channelFont = size === 'large' ? 16 : 12;
    const lineStroke = Number(size === 'large' ? 3 : size === 'medium' ? 2 : 1);

    const radiusArray: [number, number, number, number] = isHorizontal
        ? size === 'small'
            ? [0, 2, 2, 0]
            : [0, 3, 3, 0]
        : size === 'small'
          ? [2, 2, 0, 0]
          : [3, 3, 0, 0];

    const totalSeriesCount = bars.length + lines.length;

    const [disable, setDisable] = useState<string[]>([]);
    const [checked, setChecked] = useState(new Array(totalSeriesCount).fill(true));
    const [focusBar, setFocusBar] = useState<number | null>(null);
    const [mouseLeave, setMouseLeave] = useState(true);
    const [isHoveringBar, setIsHoveringBar] = useState(false);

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
        if (isThreshold && threshold !== undefined) {
            return [{ ifAbove: threshold, color: thresholdColor }];
        }
        return [];
    }, [thresholdsProp, isThreshold, threshold, thresholdColor]);

    const thresholdReferenceLines = React.useMemo(
        () =>
            !underlay
                ? thresholdsProp && thresholdsProp.length > 0
                    ? resolvedThresholds.filter((thresholdItem) => !Number.isNaN(Number(thresholdItem.ifAbove)))
                    : threshold !== undefined
                      ? [{ ifAbove: threshold, color: thresholdColor }]
                      : []
                : [],
        [resolvedThresholds, thresholdsProp, threshold, thresholdColor, underlay]
    );

    const handleLegendChange = (index: number): void => {
        setChecked((prevChecked) => {
            const newStateCheck = [...prevChecked];
            newStateCheck[index] = !prevChecked[index];
            return newStateCheck;
        });
    };

    const tooltipComponent = tooltip && (
        <Tooltip
            wrapperStyle={{ outline: 'none', visibility: !mouseLeave || isHoveringBar ? 'visible' : 'hidden' }}
            cursor={{
                stroke: theme.palette.text.primary,
                strokeWidth: '1px',
                strokeDasharray: '2 2',
                cursor: 'pointer',
            }}
            filterNull
            content={
                <MultiPointTooltip
                    active={false}
                    payload={[]}
                    xAxisKey={xAxisKey || ''}
                    yAxisUnit={yAxisUnit || ''}
                    yAxisUnitPrefix={yAxisUnitPrefix}
                    showRightYAxis={showRightYAxis}
                    lines={lines}
                    bars={bars}
                />
            }
        />
    );

    const tickInterval = Number(size === 'large' ? 0 : size === 'medium' ? 1 : 2);

    const getColorBySeriesIndex = (seriesIndex: number): string => colorPalette[seriesIndex % colorPalette.length];

    const getBarColor = (bar: LineBarComposedChartBar, barIndex: number): string =>
        bar.fill || bar.stroke || getColorBySeriesIndex(barIndex);

    const getLineColor = (line: LineBarComposedChartLine, lineIndex: number): string =>
        line.stroke || getColorBySeriesIndex(bars.length + lineIndex);

    const isRightAxisId = (axisId?: string): boolean => Boolean(axisId?.startsWith('right'));

    const resolveBarYAxisId = (axisId?: string): string => {
        if (isHorizontal) {
            return 'left';
        }

        return axisId ?? 'left';
    };

    const resolveLineYAxisId = (axisId?: string): string => {
        if (isHorizontal) {
            return 'left';
        }

        return axisId ?? 'right';
    };

    // Build legend payload from both bars and lines
    // Only include ThresholdIcon for lines when using circle legend type
    const legendPayload = [
        ...bars.map((bar, index) => ({
            dataKey: bar.dataKey,
            color: getBarColor(bar, index),
            value: bar.dataKey,
        })),
        ...lines.map((line, index) => {
            const lineColor = getLineColor(line, index);
            return {
                dataKey: line.dataKey,
                color: lineColor,
                value: line.dataKey,
                icon: legendType === 'standard' ? <ThresholdIcon color={lineColor} /> : undefined,
            };
        }),
    ];

    const maxHeight = size === 'large' ? 480 : size === 'medium' ? 355 : 255;
    const showLegend = totalSeriesCount > 1 && legendType !== 'none';

    // Determine all unique right Y-axis IDs being used
    const rightAxisIds = new Set<string>();
    if (!isHorizontal) {
        bars.forEach((bar) => {
            const resolvedAxisId = resolveBarYAxisId(bar.yAxisId);
            if (isRightAxisId(resolvedAxisId)) {
                rightAxisIds.add(resolvedAxisId);
            }
        });
        lines.forEach((line) => {
            const resolvedAxisId = resolveLineYAxisId(line.yAxisId);
            if (isRightAxisId(resolvedAxisId)) {
                rightAxisIds.add(resolvedAxisId);
            }
        });
    }
    const rightAxisArray = Array.from(rightAxisIds);
    const visibleRightAxisCount = showRightYAxis ? rightAxisArray.length : 0;
    const chartRightMargin = 20 + visibleRightAxisCount * 40;
    const chartLeftMargin = isHorizontal ? 56 : 28;

    return (
        <Box
            data-testid="line-bar-chart"
            className={['blui-LineBarComposedChart-root', generatedClasses.root].filter(Boolean).join(' ')}
            sx={sx}
            style={style}
        >
            <Box
                className={['blui-LineBarComposedChart-chartContainer', `${size}Axis`, generatedClasses.chartContainer]
                    .filter(Boolean)
                    .join(' ')}
                sx={{ maxWidth: size === 'large' ? 1000 : size === 'medium' ? 600 : 400 }}
            >
                {showLegend &&
                    (legendType === 'standard' ? (
                        <CircleLegend payload={legendPayload} generatedClasses={generatedClasses} />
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
                    <ComposedChart
                        layout={isHorizontal ? 'vertical' : 'horizontal'}
                        barCategoryGap="20%"
                        barGap={barGap}
                        barSize={barSize}
                        height={size === 'large' ? 540 : size === 'medium' ? 355 : 255}
                        data={data}
                        style={{ cursor: mouseLeave ? 'default' : 'pointer' }}
                        margin={{
                            right: chartRightMargin,
                            top: 18,
                            left: chartLeftMargin,
                        }}
                        onMouseMove={(state) => {
                            if (state?.isTooltipActive) {
                                setFocusBar(
                                    state.activeTooltipIndex === null ? null : Number(state.activeTooltipIndex)
                                );
                                setMouseLeave(false);
                            } else {
                                setFocusBar(null);
                                setMouseLeave(true);
                            }
                        }}
                        onMouseLeave={() => {
                            setFocusBar(null);
                            setMouseLeave(true);
                            setIsHoveringBar(false);
                        }}
                    >
                        {underlay && renderChartUnderlay(underlay.props)}

                        <CartesianGrid
                            yAxisId="left"
                            strokeDasharray="3 3"
                            stroke={theme.palette.divider}
                            vertical={isHorizontal}
                            horizontal={!isHorizontal}
                        />

                        {isHorizontal ? (
                            <>
                                <XAxis
                                    type="number"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={(tickProps: any) => (
                                        <HorizontalXValueLabel
                                            {...tickProps}
                                            yAxisUnit={yAxisUnit}
                                            yAxisUnitPrefix={yAxisUnitPrefix}
                                            channelFont={channelFont}
                                        />
                                    )}
                                    interval="preserveStartEnd"
                                />
                                <YAxis
                                    yAxisId="left"
                                    type="category"
                                    dataKey={xAxisKey}
                                    axisLine={false}
                                    tickLine={false}
                                    interval={0}
                                    tick={(tickProps: any) => (
                                        <HorizontalYCategoryLabel {...tickProps} channelFont={channelFont} />
                                    )}
                                    width={100}
                                    tickMargin={10}
                                />
                            </>
                        ) : (
                            <>
                                <XAxis
                                    axisLine={false}
                                    interval={tickInterval}
                                    dataKey={xAxisKey}
                                    tickLine={false}
                                    padding={{ left: 12, right: 12 }}
                                    tick={(tickProps: any) => (
                                        <XChannelValueLabel {...tickProps} channelFont={channelFont} />
                                    )}
                                />
                                <YAxis
                                    yAxisId="left"
                                    width={80}
                                    tickLine={false}
                                    tick={(tickProps: any) => {
                                        const leftSeriesForAxis = [
                                            ...bars.filter((b) => resolveBarYAxisId(b.yAxisId) === 'left'),
                                            ...lines.filter((l) => resolveLineYAxisId(l.yAxisId) === 'left'),
                                        ];
                                        const leftUnitForAxis = yAxisUnit ?? leftSeriesForAxis[0]?.unit;
                                        const leftPrefixForAxis = leftSeriesForAxis[0]?.unitPrefix;
                                        return (
                                            <YChannelValueLabel
                                                {...tickProps}
                                                yAxisUnit={leftUnitForAxis}
                                                yAxisUnitPrefix={yAxisUnitPrefix ?? Boolean(leftPrefixForAxis)}
                                                channelFont={channelFont}
                                            />
                                        );
                                    }}
                                    axisLine={false}
                                />
                                {rightAxisArray.map((axisId) => {
                                    // Get unit for this axis from first line/bar that uses it
                                    const seriesForAxis = [
                                        ...bars.filter((b) => resolveBarYAxisId(b.yAxisId) === axisId),
                                        ...lines.filter((l) => resolveLineYAxisId(l.yAxisId) === axisId),
                                    ];
                                    const unitForAxis = seriesForAxis[0]?.unit;
                                    const prefixForAxis = seriesForAxis[0]?.unitPrefix;
                                    const suffixForAxis = seriesForAxis[0]?.unitSuffix;

                                    return (
                                        <YAxis
                                            key={`${axisId}-axis`}
                                            yAxisId={axisId}
                                            orientation="right"
                                            hide={!showRightYAxis}
                                            tickLine={false}
                                            tick={(tickProps: any) => (
                                                <YChannelValueLabelRight
                                                    {...tickProps}
                                                    yAxisUnit={unitForAxis}
                                                    yAxisUnitPrefix={yAxisUnitPrefix}
                                                    unitPrefix={prefixForAxis}
                                                    unitSuffix={suffixForAxis}
                                                    channelFont={channelFont}
                                                />
                                            )}
                                            axisLine={false}
                                        />
                                    );
                                })}
                            </>
                        )}

                        {/* Render bars */}
                        {bars &&
                            bars
                                .filter((bar) => !_.includes(disable, bar.dataKey))
                                .map((bar, _barIndex, filteredBars) => {
                                    const barIndex = _barIndex;
                                    const originalIndex = bars.findIndex((b) => b.dataKey === bar.dataKey);
                                    const isTopOfStack = bar.stackId
                                        ? filteredBars.filter((b) => b.stackId === bar.stackId).pop()?.dataKey ===
                                          bar.dataKey
                                        : true;
                                    const barRadius = isTopOfStack
                                        ? radiusArray
                                        : ([0, 0, 0, 0] as [number, number, number, number]);
                                    const barFill = getBarColor(bar, originalIndex);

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
                                            .slice(0, barIndex)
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
                                            key={bar.dataKey}
                                            type="monotone"
                                            dataKey={bar.dataKey}
                                            stackId={bar.stackId}
                                            yAxisId={resolveBarYAxisId(bar.yAxisId)}
                                            fill={barFill}
                                            radius={barRadius}
                                            style={{ cursor: 'pointer' }}
                                            onMouseEnter={() => setIsHoveringBar(true)}
                                            onMouseLeave={() => setIsHoveringBar(false)}
                                            shape={(shapeProps: any) => {
                                                const resolvedValue = Number(
                                                    shapeProps.payload?.[bar.dataKey] ?? shapeProps.value ?? 0
                                                );
                                                const { stackStartValue, stackEndValue } = getStackOffsets(
                                                    shapeProps.payload
                                                );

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
                                                    />
                                                );
                                            }}
                                        >
                                            {data.map((entry, idx) => (
                                                <Cell
                                                    opacity={focusBar !== idx || mouseLeave ? '100%' : '70%'}
                                                    key={`${entry[xAxisKey || '']}${bar.dataKey}`}
                                                />
                                            ))}
                                        </Bar>
                                    );
                                })}

                        {/* Render lines */}
                        {lines &&
                            lines
                                .filter((line) => !_.includes(disable, line.dataKey))
                                .map((line) => {
                                    const originalIndex = lines.findIndex((l) => l.dataKey === line.dataKey);
                                    const lineColor = getLineColor(line, originalIndex);

                                    return (
                                        <Line
                                            key={line.dataKey}
                                            type="linear"
                                            dataKey={line.dataKey}
                                            yAxisId={resolveLineYAxisId(line.yAxisId)}
                                            stroke={lineColor}
                                            strokeWidth={lineStroke}
                                            dot={
                                                line.dot !== false && {
                                                    r: 4,
                                                    fill: theme.palette.background.paper,
                                                    stroke: lineColor,
                                                    strokeWidth: 2,
                                                }
                                            }
                                            isAnimationActive={true}
                                            style={{ cursor: 'pointer' }}
                                            activeDot={{
                                                r: 4,
                                                fill: theme.palette.background.paper,
                                                stroke: lineColor,
                                                strokeWidth: 2,
                                                onMouseEnter: () => setIsHoveringBar(true),
                                                onMouseLeave: () => setIsHoveringBar(false),
                                            }}
                                        />
                                    );
                                })}

                        {/* Reference lines */}
                        {xReferenceLines.map((refLine, index) => (
                            <ReferenceLine
                                key={`x-ref-line-${String(refLine.value)}-${index}`}
                                x={isHorizontal ? undefined : refLine.value}
                                y={isHorizontal ? refLine.value : undefined}
                                yAxisId="left"
                                stroke={theme.palette.text.primary}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        refLineStyle={refLine.style ?? 'text'}
                                        pos={isHorizontal ? 'y' : 'x'}
                                        yRefLabelText={refLine.label}
                                        xRefLabelText={refLine.label}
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
                                yAxisId="left"
                                stroke={theme.palette.text.primary}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        refLineStyle={refLine.style ?? 'text'}
                                        pos={isHorizontal ? 'x' : 'y'}
                                        yRefLabelText={refLine.label}
                                        xRefLabelText={refLine.label}
                                        isOutside={false}
                                        size={size}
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
                                    yAxisId="left"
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
                                            size={size}
                                        />
                                    }
                                />
                            );
                        })}

                        {tooltipComponent}
                    </ComposedChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
};
