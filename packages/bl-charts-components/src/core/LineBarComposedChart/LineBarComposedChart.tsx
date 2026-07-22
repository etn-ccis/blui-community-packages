import React, { useState } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import { Box, Typography, Checkbox, useTheme } from '@mui/material';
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
    ReferenceArea,
    ResponsiveContainer,
} from 'recharts';
import _ from 'lodash';
import { LineBarComposedChartProps, LineBarComposedChartLine, LineBarComposedChartBar } from './types';
import { dataVisLightColors, dataVisDarkColors, dataVisUnderlay } from '../../tokens';
import { ThresholdIcon } from '../BarChart/ThresholdIcon';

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
    threshold?: number;
    thresholdColor?: string;
    value: number;
    radius?: [number, number, number, number];
    isHorizontal?: boolean;
    strokeWidth?: number;
};

const ThresholdBarShape = (props: ThresholdBarShapeProps): JSX.Element => {
    const { x, y, width, height, fill, threshold, thresholdColor, value, radius, isHorizontal, strokeWidth } = props;

    const topRadius = isHorizontal ? radius?.[1] || 0 : radius?.[0] || 0;
    const gap = strokeWidth || 0;
    const adjustedHeight = isHorizontal ? height : Math.max(0, height - gap);
    const adjustedWidth = isHorizontal ? Math.max(0, width - gap) : width;
    const adjustedY = isHorizontal ? y : y + gap;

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
                d={getRoundedRectPath(x, adjustedY, adjustedWidth, adjustedHeight, topRadius, isHorizontal ?? false)}
                fill={fill}
                style={{ cursor: 'pointer' }}
            />
        );
    }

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
                d={getRoundedRectPath(x, adjustedY, adjustedWidth, adjustedHeight, topRadius, isHorizontal ?? false)}
                fill={fill}
                style={{ cursor: 'pointer' }}
            />
        );
    }

    const thresholdRatio = Math.min(1, Math.max(0, Math.abs(threshold) / Math.abs(value)));

    if (isHorizontal) {
        const thresholdWidth = adjustedWidth * thresholdRatio;
        const overflowWidth = adjustedWidth - thresholdWidth;

        return (
            <g style={{ cursor: 'pointer' }}>
                <rect x={x} y={y} width={thresholdWidth} height={height} fill={fill} />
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

    const thresholdHeight = adjustedHeight * thresholdRatio;
    const overflowHeight = adjustedHeight - thresholdHeight;

    return (
        <g style={{ cursor: 'pointer' }}>
            <rect x={x} y={adjustedY + overflowHeight} width={width} height={thresholdHeight} fill={fill} />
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
}: CheckboxLegendProps): JSX.Element => (
    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingBottom: '30px' }}>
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
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }}>{dataKey}</Typography>
                </Box>
            );
        })}
    </Box>
);

type CircleLegendProps = {
    payload: LegendPayloadItem[];
};

const CircleLegend = ({ payload }: CircleLegendProps): JSX.Element => (
    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}>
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
    yAxisUnitPrefix?: string;
    yAxisUnitSuffix?: string;
    channelFont: number;
};

const YChannelValueLabel = ({
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    yAxisUnitSuffix,
    channelFont,
}: YChannelValueLabelProps): JSX.Element => {
    const numY = typeof y === 'number' ? y : Number(y);
    const labelHeight = 20;
    const ypos = numY - labelHeight / 2;
    const prefix = yAxisUnitPrefix || '';
    const suffix = yAxisUnitSuffix || '';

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
                {yAxisUnitPrefix || yAxisUnitSuffix ? (
                    <Typography
                        sx={{
                            fontSize: channelFont,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }}
                    >
                        {prefix}
                        {payload.value}
                        {suffix}
                        {yAxisUnit ? ` ${yAxisUnit}` : ''}
                    </Typography>
                ) : (
                    <ChannelValue
                        value={payload.value}
                        units={yAxisUnit}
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

type YChannelValueLabelRightProps = {
    x: number;
    y: number;
    payload: { value: string | number };
    yAxisUnit?: string;
    yAxisUnitPrefix?: string;
    yAxisUnitSuffix?: string;
    channelFont: number;
};

const YChannelValueLabelRight = ({
    x,
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    yAxisUnitSuffix,
    channelFont,
}: YChannelValueLabelRightProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);
    const labelHeight = 20;
    const ypos = numY - labelHeight / 2;
    const prefix = yAxisUnitPrefix || '';
    const suffix = yAxisUnitSuffix || '';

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
                {yAxisUnitPrefix || yAxisUnitSuffix ? (
                    <Typography
                        sx={{
                            fontSize: channelFont,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }}
                    >
                        {prefix}
                        {payload.value}
                        {suffix}
                        {yAxisUnit ? ` ${yAxisUnit}` : ''}
                    </Typography>
                ) : (
                    <ChannelValue
                        value={payload.value}
                        units={yAxisUnit}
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
    yAxisUnitPrefix?: string;
    yAxisUnitSuffix?: string;
    channelFont: number;
};

const HorizontalXValueLabel = ({
    x,
    y,
    payload,
    yAxisUnit,
    yAxisUnitPrefix,
    yAxisUnitSuffix,
    channelFont,
}: HorizontalXValueLabelProps): JSX.Element => {
    const numX = typeof x === 'number' ? x : Number(x);
    const numY = typeof y === 'number' ? y : Number(y);
    const prefix = yAxisUnitPrefix || '';
    const suffix = yAxisUnitSuffix || '';

    return (
        <foreignObject x={numX - 30} y={numY} width="80px" height="30px">
            {yAxisUnitPrefix || yAxisUnitSuffix ? (
                <Typography
                    sx={{
                        fontSize: channelFont,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                    }}
                >
                    {prefix}
                    {payload.value}
                    {suffix}
                    {yAxisUnit ? ` ${yAxisUnit}` : ''}
                </Typography>
            ) : (
                <ChannelValue
                    value={payload.value}
                    units={yAxisUnit}
                    fontSize={channelFont}
                    unitSpace="auto"
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            )}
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
    yAxisUnitPrefix?: string;
    yAxisUnitSuffix?: string;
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
    yAxisUnitSuffix,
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
                    let prefixForItem = yAxisUnitPrefix || '';
                    let suffixForItem = yAxisUnitSuffix || '';
                    const isRightAxis =
                        barMatch?.yAxisId?.toString().startsWith('right') ||
                        lineMatch?.yAxisId?.toString().startsWith('right');

                    if (isRightAxis) {
                        unitForItem = lineMatch?.unit || barMatch?.unit || yAxisUnit;
                        prefixForItem = lineMatch?.unitPrefix || barMatch?.unitPrefix || yAxisUnitPrefix || '';
                        suffixForItem = lineMatch?.unitSuffix || barMatch?.unitSuffix || yAxisUnitSuffix || '';
                    } else if (lineMatch?.unit) {
                        unitForItem = lineMatch.unit;
                        prefixForItem = lineMatch.unitPrefix || yAxisUnitPrefix || '';
                        suffixForItem = lineMatch.unitSuffix || yAxisUnitSuffix || '';
                    } else if (barMatch?.unit) {
                        unitForItem = barMatch.unit;
                        prefixForItem = barMatch.unitPrefix || yAxisUnitPrefix || '';
                        suffixForItem = barMatch.unitSuffix || yAxisUnitSuffix || '';
                    }

                    const formattedUnit = `${prefixForItem}${unitForItem || ''}${suffixForItem}`;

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
        yAxisUnitSuffix,
        tooltip,
        legend,
        size = 'medium',
        xRefLineValue,
        yRefLineValue,
        yRefLabelText,
        xRefLabelText,
        yRefLineStyle,
        xRefLineStyle,
        isThreshold = false,
        legendType = 'circle',
        threshold,
        thresholdColor = dataVisUnderlay.danger,
        thresholdZones,
        barGap = 4,
        barSize = 24,
        showRightYAxis = true,
        sx,
        style,
        classes,
    } = props;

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

    const [disable, setDisable] = useState<string[]>([]);
    const [checked, setChecked] = useState(new Array(bars.length + lines.length).fill(true));
    const [focusBar, setFocusBar] = useState<number | null>(null);
    const [mouseLeave, setMouseLeave] = useState(true);
    const [isHoveringBar, setIsHoveringBar] = useState(false);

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
                    yAxisUnitSuffix={yAxisUnitSuffix}
                    showRightYAxis={showRightYAxis}
                    lines={lines}
                    bars={bars}
                />
            }
        />
    );

    const tickInterval = Number(size === 'large' ? 0 : size === 'medium' ? 1 : 2);
    // Build legend payload from both bars and lines
    // Only include ThresholdIcon for lines when using circle legend type
    const legendPayload = [
        ...bars.map((bar, index) => ({
            dataKey: bar.dataKey,
            color: bar.fill || bar.stroke || colorPalette[index % colorPalette.length],
            value: bar.dataKey,
        })),
        ...lines.map((line, index) => {
            const lineColor = line.stroke || colorPalette[(bars.length + index) % colorPalette.length];
            return {
                dataKey: line.dataKey,
                color: lineColor,
                value: line.dataKey,
                icon: legendType === 'circle' ? <ThresholdIcon color={lineColor} /> : undefined,
            };
        }),
    ];

    const maxHeight = size === 'large' ? 480 : size === 'medium' ? 355 : 255;
    const showLegend = legend && bars.length + lines.length > 1;

    // Determine all unique right Y-axis IDs being used
    const rightAxisIds = new Set<string>();
    bars.forEach((bar) => {
        if (bar.yAxisId?.startsWith('right')) {
            rightAxisIds.add(bar.yAxisId);
        }
    });
    lines.forEach((line) => {
        if (line.yAxisId?.startsWith('right')) {
            rightAxisIds.add(line.yAxisId);
        }
    });
    // If showRightYAxis is true but no explicit right axes, add 'right'
    if (showRightYAxis && rightAxisIds.size === 0) {
        rightAxisIds.add('right');
    }
    const rightAxisArray = Array.from(rightAxisIds);
    const chartRightMargin = 20 + rightAxisArray.length * 40;
    const chartLeftMargin = isHorizontal ? 56 : 28;

    return (
        <Box
            data-testid="line-bar-chart"
            className={`blui-LineBarComposedChart-root ${classes?.root || ''}`}
            sx={sx}
            style={style}
        >
            <Box
                className={`blui-LineBarComposedChart-chartContainer ${size}Axis ${classes?.chartContainer || ''}`}
                sx={{ maxWidth: size === 'large' ? 1000 : size === 'medium' ? 600 : 400 }}
            >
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
                        {/* Threshold zone backgrounds - rendered before grid so grid lines appear on top */}
                        {computedThresholdZones.map((zone, index) => (
                            <ReferenceArea
                                key={`threshold-zone-${index}`}
                                yAxisId="left"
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
                                yAxisId="left"
                                y={isHorizontal ? undefined : zone.max}
                                x={isHorizontal ? zone.max : undefined}
                                stroke="none"
                                label={<ThresholdZoneIconLabel color={zone.color} icon={zone.icon} />}
                            />
                        ))}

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
                                            yAxisUnitSuffix={yAxisUnitSuffix}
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
                                    tick={(tickProps: any) => (
                                        <YChannelValueLabel
                                            {...tickProps}
                                            yAxisUnit={yAxisUnit}
                                            yAxisUnitPrefix={yAxisUnitPrefix}
                                            yAxisUnitSuffix={yAxisUnitSuffix}
                                            channelFont={channelFont}
                                        />
                                    )}
                                    axisLine={false}
                                />
                                {rightAxisArray.map((axisId) => {
                                    // Get unit for this axis from first line/bar that uses it
                                    const seriesForAxis = [
                                        ...bars.filter((b) => b.yAxisId === axisId),
                                        ...lines.filter((l) => l.yAxisId === axisId),
                                    ];
                                    const unitForAxis = seriesForAxis[0]?.unit;
                                    const prefixForAxis = seriesForAxis[0]?.unitPrefix;
                                    const suffixForAxis = seriesForAxis[0]?.unitSuffix;

                                    return (
                                        <YAxis
                                            key={`${axisId}-axis`}
                                            yAxisId={axisId}
                                            orientation="right"
                                            tickLine={false}
                                            tick={(tickProps: any) => (
                                                <YChannelValueLabelRight
                                                    {...tickProps}
                                                    yAxisUnit={unitForAxis}
                                                    yAxisUnitPrefix={prefixForAxis}
                                                    yAxisUnitSuffix={suffixForAxis}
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
                                    const originalIndex = bars.findIndex((b) => b.dataKey === bar.dataKey);
                                    const isTopOfStack = bar.stackId
                                        ? filteredBars.filter((b) => b.stackId === bar.stackId).pop()?.dataKey ===
                                          bar.dataKey
                                        : true;
                                    const barRadius = isTopOfStack
                                        ? radiusArray
                                        : ([0, 0, 0, 0] as [number, number, number, number]);
                                    const barFill =
                                        bar.fill || bar.stroke || colorPalette[originalIndex % colorPalette.length];

                                    return (
                                        <Bar
                                            key={bar.dataKey}
                                            type="monotone"
                                            dataKey={bar.dataKey}
                                            stackId={bar.stackId}
                                            yAxisId={isHorizontal ? 'left' : bar.yAxisId || 'left'}
                                            fill={barFill}
                                            radius={barRadius}
                                            style={{ cursor: 'pointer' }}
                                            onMouseEnter={() => setIsHoveringBar(true)}
                                            onMouseLeave={() => setIsHoveringBar(false)}
                                            shape={(shapeProps: any) => (
                                                <ThresholdBarShape
                                                    {...shapeProps}
                                                    fill={barFill}
                                                    threshold={isThreshold ? threshold : undefined}
                                                    thresholdColor={thresholdColor}
                                                    value={shapeProps.payload?.[bar.dataKey] || shapeProps.value}
                                                    radius={barRadius}
                                                    isHorizontal={isHorizontal}
                                                    strokeWidth={bar.stackId ? 2 : 0}
                                                />
                                            )}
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
                                    const lineColor =
                                        line.stroke ||
                                        colorPalette[(bars.length + originalIndex) % colorPalette.length];

                                    return (
                                        <Line
                                            key={line.dataKey}
                                            type="linear"
                                            dataKey={line.dataKey}
                                            yAxisId={
                                                isHorizontal
                                                    ? 'left'
                                                    : line.yAxisId || (showRightYAxis ? 'right' : 'left')
                                            }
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
                        {xRefLineValue !== undefined && (
                            <ReferenceLine
                                x={xRefLineValue}
                                yAxisId="left"
                                stroke={theme.palette.text.primary}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        refLineStyle={xRefLineStyle || 'text'}
                                        pos="x"
                                        xRefLabelText={xRefLabelText}
                                        isOutside={false}
                                        size={size}
                                    />
                                }
                            />
                        )}

                        {yRefLineValue !== undefined && (
                            <ReferenceLine
                                y={yRefLineValue}
                                yAxisId="left"
                                stroke={theme.palette.text.primary}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        refLineStyle={yRefLineStyle || 'text'}
                                        pos="y"
                                        yRefLabelText={yRefLabelText}
                                        isOutside={false}
                                        size={size}
                                    />
                                }
                            />
                        )}

                        {/* Threshold reference line */}
                        {threshold !== undefined && (
                            <ReferenceLine
                                y={isHorizontal ? undefined : threshold}
                                x={isHorizontal ? threshold : undefined}
                                yAxisId="left"
                                stroke={theme.palette.text.primary}
                                strokeWidth={1}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        refLineStyle="text"
                                        pos="y"
                                        isOutside={false}
                                        yRefLabelText={`${threshold}${yAxisUnit ? ` ${yAxisUnit}` : ''}`}
                                        size={size}
                                    />
                                }
                            />
                        )}

                        {tooltipComponent}
                    </ComposedChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
};
