import React, { useState, forwardRef, useRef } from 'react';
import { ChannelValue, EmptyState } from '@brightlayer-ui/react-components';
import { Box, Typography, Checkbox, useTheme, unstable_composeClasses as composeClasses } from '@mui/material';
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
import { BarChartProps, MultiPointTooltipWithHeadingProps, CheckboxLegendProps, CircleLegendProps } from './types';
import { BarChartClassKey, BarChartClasses, getBarChartUtilityClass } from './BarChartClasses';
import { dataVisLightColors, dataVisDarkColors, dataVisUnderlay, chartMotion } from '../../tokens';
import { renderBarChartUnderlay } from '../../components/ChartUnderlay/ChartUnderlay';
import { Description } from '@mui/icons-material';
import { barEntryKeyframes, ThresholdBarShape } from './ThresholdBarShape';
import { CustomRefLabel } from './CustomRefLabel';
import { HorizontalXValueLabel, HorizontalYCategoryLabel, XChannelValueLabel, YChannelValueLabel } from './AxisLabels';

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
            const activeLegendKey = hoveredLegendKey ?? null;
            const isDimmed = activeLegendKey !== null && activeLegendKey !== dataKey;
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
        emptyStateProps,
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

    // Guard against empty/undefined data: the predictive path and the XAxis `data.some(...)` check
    // both dereference `data`, so render a simple empty state instead of crashing.
    if (!data || data.length === 0) {
        return (
            <EmptyState
                title={'No Data Available'}
                description="There is no data to display for this chart."
                icon={<Description />}
                {...emptyStateProps}
            />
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
                                                        animationDelay={barOrder * chartMotion.duration.staggerDelay}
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
