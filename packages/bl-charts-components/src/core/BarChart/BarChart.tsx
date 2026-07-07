import React, { useState } from 'react';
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
import _ from 'lodash';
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
    isHorizontal: boolean = false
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
    const positionRef = (): number => {
        if (isOutside) {
            return viewBox.width + 60;
        }
        return viewBox.width - 10;
    };

    const defaultTextStyle: React.CSSProperties = {
        fontFamily: 'Open Sans',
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
                    x={pos === 'y' ? positionRef() : viewBox.x - 30}
                    y={pos === 'y' ? viewBox.y - 8 : viewBox.y + 20}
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
                x={pos === 'y' ? positionRef() : viewBox.x}
                y={pos === 'y' ? viewBox.y : viewBox.y + 30}
                dy={pos === 'y' ? 3 : 3}
                dx={pos === 'y' ? 0 : -25}
                fill={theme.palette.text.primary}
                stroke={theme.palette.background.paper}
                strokeWidth={3}
                strokeLinejoin="round"
                strokeLinecap="round"
                paintOrder="stroke fill"
                style={{
                    fontFamily: 'Open Sans',
                    fontSize: '14px',
                    fontStyle: 'normal',
                    fontWeight: 700,
                    lineHeight: '16px',
                    letterSpacing: '0.2px',
                    ...labelStyle,
                }}
            >
                {pos === 'y' ? yRefLabelText : xRefLabelText}
            </text>
        </g>
    ) : (
        <g>
            <rect
                x={pos === 'y' ? positionRef() : viewBox.x - 35}
                y={pos === 'y' ? viewBox.y - 15 : viewBox.y + 20}
                width={backgroundStyle?.width ?? 70}
                height={backgroundStyle?.height ?? 30}
                rx={backgroundStyle?.rx ?? 15}
                fill={backgroundStyle?.fill ?? '#424e54'}
                fillOpacity={backgroundStyle?.fillOpacity ?? 1}
                stroke={backgroundStyle?.stroke}
                strokeWidth={backgroundStyle?.strokeWidth}
                strokeOpacity={backgroundStyle?.strokeOpacity}
            />
            <text
                x={pos === 'y' ? positionRef() : viewBox.x}
                y={pos === 'y' ? viewBox.y : viewBox.y + 30}
                fill="#111"
                dy={pos === 'y' ? 4 : 10}
                dx={pos === 'y' ? 11 : -23}
                style={{
                    ...defaultTextStyle,
                    fill: '#ffffff',
                    ...labelStyle,
                }}
            >
                {pos === 'y' ? yRefLabelText : xRefLabelText}
            </text>
        </g>
    );
};

const handleLegendClick = (
    dataKey: string | boolean,
    disable: string[],
    setDisable: React.Dispatch<React.SetStateAction<string[]>>
): void => {
    if (_.includes(disable, dataKey)) {
        setDisable([...disable.filter((obj) => obj !== dataKey)]);
    } else {
        // @ts-ignore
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
    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingBottom: '30px' }}>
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
                        sx={{
                            color,
                            '&.Mui-checked': {
                                color: { color },
                            },
                            '&:hover': {
                                backgroundColor: 'transparent',
                            },
                        }}
                        onClick={() => {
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

const XChannelValueLabel = ({ x, y, payload, channelFont }: XChannelValueLabelProps): JSX.Element => (
    <foreignObject x={x - 12} y={y} width="100px" height="417px">
        <ChannelValue
            value={payload.value}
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

const YChannelValueLabel = ({ y, payload, yAxisUnit, channelFont }: YChannelValueLabelProps): JSX.Element => {
    const labelHeight = 20;
    const ypos = y - labelHeight / 2;
    return (
        <foreignObject x="0" y={ypos} width="60px" height={`${labelHeight}px`}>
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

const HorizontalXValueLabel = ({ x, y, payload, yAxisUnit, channelFont }: HorizontalXValueLabelProps): JSX.Element => (
    <foreignObject x={x - 30} y={y} width="80px" height="30px">
        <ChannelValue
            value={payload.value}
            units={yAxisUnit}
            fontSize={channelFont}
            unitSpace="auto"
            placeholder={undefined}
            onPointerEnterCapture={undefined}
            onPointerLeaveCapture={undefined}
        />
    </foreignObject>
);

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

const MultiPointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    threshold,
    thresholdZones,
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
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '20px',
                    color: theme.palette.text.primary,
                }}
            >
                <Box sx={{ fontWeight: 600, fontSize: '16px' }}>{payload[0].payload[xAxisKey]}</Box>
                {payload.map((line, index) => (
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
                        <Box sx={{ left: '10px', bottom: '3px', position: 'relative' }}>{payload[index]?.name}</Box>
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
                                key={line.dataKey}
                                value={payload[0].payload[line.dataKey]}
                                units={yAxisUnit}
                                unitSpace="show"
                                color={theme.palette.text.primary}
                                placeholder={undefined}
                                onPointerEnterCapture={undefined}
                                onPointerLeaveCapture={undefined}
                            />
                        </Box>
                        <br />
                    </Box>
                ))}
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
                        <Box sx={{ left: '10px', bottom: '0px', position: 'relative' }}>Threshold</Box>
                        <Box
                            sx={{
                                paddingLeft: '50px',
                                position: 'relative',
                                float: 'right',
                                marginLeft: 'auto',
                                marginRight: 0,
                            }}
                        >
                            <ChannelValue
                                value={threshold}
                                units={yAxisUnit}
                                unitSpace="show"
                                color={theme.palette.text.primary}
                                placeholder={undefined}
                                onPointerEnterCapture={undefined}
                                onPointerLeaveCapture={undefined}
                            />
                        </Box>
                    </Box>
                )}
            </Box>
        );
    }
    return null;
};

export const BarChart: React.FC<BarChartProps> = (props) => {
    const {
        bars,
        xAxisKey,
        data,
        yAxisUnit,
        tooltip,
        legend,
        size = 'medium',
        xRefLineValue,
        yRefLineValue,
        yRefLabelText,
        xRefLabelText,
        yRefLineStyle,
        xRefLineStyle,
        negative,
        orientation = 'vertical',
        legendType = 'circle',
        threshold,
        thresholdColor = dataVisUnderlay.danger,
        thresholdZones,
        barGap = 4,
        showCursor = false,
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
    const [checked, setChecked] = useState([true, true, true, true]);
    const [focusBar, setFocusBar] = useState<number | null>(null);
    const [mouseLeave, setMouseLeave] = useState(true);
    const [isHoveringBar, setIsHoveringBar] = useState(false);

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
            cursor={
                showCursor
                    ? {
                          stroke: theme.palette.text.primary,
                          strokeWidth: 1,
                          strokeDasharray: '6 6',
                      }
                    : false
            }
            filterNull
            content={
                <MultiPointTooltipWithHeading
                    active={false}
                    payload={[]}
                    xAxisKey={xAxisKey || ''}
                    yAxisUnit={yAxisUnit || ''}
                    threshold={threshold}
                    thresholdColor={thresholdColor}
                    thresholdZones={thresholdZones}
                />
            }
        />
    );
    const tickInterval = Number(size === 'large' ? 0 : size === 'medium' ? 1 : 2);
    const legendPayload = bars.map((bar, index) => ({
        dataKey: bar.dataKey,
        color: bar.fill || bar.stroke || colorPalette[index % colorPalette.length],
        value: bar.dataKey,
    }));
    const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;

    // Only show legend when there are 2 or more bars
    const showLegend = legend && bars.length > 1;

    return (
        <Box data-testid="bar">
            <Box className={`${size}Axis`} sx={{ maxWidth: size === 'large' ? 960 : size === 'medium' ? 420 : 320 }}>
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
                        barSize={24}
                        height={size === 'large' ? 600 : size === 'medium' ? 355 : 255}
                        data={data}
                        stackOffset="sign"
                        margin={{
                            right: 80,
                            top: 18,
                            left: isHorizontal ? 56 : 16,
                        }}
                        onMouseMove={(state) => {
                            if (state?.isTooltipActive) {
                                setFocusBar(
                                    state.activeTooltipIndex == null ? null : Number(state.activeTooltipIndex)
                                );
                                setMouseLeave(false);
                            } else {
                                setFocusBar(null);
                                setMouseLeave(true);
                            }
                        }}
                    >
                        <CartesianAxis tickMargin={4} />
                        {/* Threshold zone backgrounds - rendered before grid so grid lines appear on top */}
                        {thresholdZones?.map((zone, index) => (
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
                        {/* Threshold zone icons - positioned at top-left of each zone */}
                        {thresholdZones?.map(
                            (zone, index) =>
                                zone.icon && (
                                    <ReferenceLine
                                        key={`threshold-zone-icon-${index}`}
                                        y={isHorizontal ? undefined : zone.max}
                                        x={isHorizontal ? zone.max : undefined}
                                        stroke="none"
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
                                                        color: zone.color,
                                                        '& svg': {
                                                            width: 14,
                                                            height: 14,
                                                        },
                                                    }}
                                                >
                                                    {zone.icon}
                                                </Box>
                                            </foreignObject>
                                        )}
                                    />
                                )
                        )}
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
                                    tick={(tickProps: any) => (
                                        <HorizontalXValueLabel
                                            {...tickProps}
                                            yAxisUnit={yAxisUnit}
                                            channelFont={channelFont}
                                        />
                                    )}
                                    interval="preserveStartEnd"
                                />
                                <YAxis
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
                            // Vertical bar chart (default)
                            <>
                                {negative ? (
                                    <XAxis
                                        dataKey={xAxisKey}
                                        interval={tickInterval}
                                        tick={{ fill: '#424E54' }}
                                        strokeDasharray="3 3"
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                ) : (
                                    <XAxis
                                        axisLine={false}
                                        interval={tickInterval}
                                        dataKey={xAxisKey}
                                        tickLine={false}
                                        tick={(tickProps: any) => (
                                            <XChannelValueLabel {...tickProps} channelFont={channelFont} />
                                        )}
                                    />
                                )}
                                <YAxis
                                    tickLine={false}
                                    tick={(tickProps: any) => (
                                        <YChannelValueLabel
                                            {...tickProps}
                                            yAxisUnit={yAxisUnit}
                                            channelFont={channelFont}
                                        />
                                    )}
                                    axisLine={false}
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
                                            {data.map((entry, idx) => (
                                                <Cell
                                                    opacity={focusBar !== idx || mouseLeave ? '100%' : '70%'}
                                                    key={`${entry[xAxisKey || '']}${bar.dataKey}`}
                                                />
                                            ))}
                                        </Bar>
                                    );
                                })}
                        <ReferenceLine
                            x={String(xRefLineValue).length === 0 ? 'Fri' : xRefLineValue}
                            stroke={theme.palette.text.primary}
                            ifOverflow="visible"
                            label={
                                <CustomRefLabel
                                    refLineStyle={xRefLineStyle || 'text'}
                                    pos="x"
                                    yRefLabelText={yRefLabelText}
                                    xRefLabelText={xRefLabelText}
                                    width="100%"
                                    isOutside={false}
                                    size={size}
                                />
                            }
                        />
                        {negative ? (
                            <ReferenceLine y={0} stroke="black" ifOverflow="visible" />
                        ) : (
                            <ReferenceLine
                                y={yRefLineValue}
                                stroke={theme.palette.text.primary}
                                ifOverflow="visible"
                                label={
                                    <CustomRefLabel
                                        pos="y"
                                        isOutside={false}
                                        refLineStyle={yRefLineStyle || 'text'}
                                        size={size}
                                        yRefLabelText={yRefLabelText}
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
};
