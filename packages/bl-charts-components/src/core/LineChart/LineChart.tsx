import React, { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Box, Typography, useTheme, unstable_composeClasses as composeClasses } from '@mui/material';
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
import { LineChartProps, FindMinAndMaxYAxisValuesProps } from './types';
import {
    CheckboxLegend,
    DotLegend,
    MultiPointTooltipWithHeading,
    renderChartUnderlay,
    SinglePointTooltipWithHeading,
} from '../../components';
import { LineChartClassKey, LineChartClasses, getLineChartUtilityClass } from './LineChartClasses';
import { dataVisDarkColors, dataVisLightColors } from '../../tokens';
import { CustomReferenceLineLabel } from './CustomReferenceLineLabel';
import { XChannelValueLabel } from './XAxislabel';
import { YChannelValueLabel } from './YAxisLabel';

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
    const lineStroke = lineWidth ?? Number(size === 'large' ? 3 : size === 'medium' ? 2 : 2);
    const lineAnimationDuration = 1000;
    const lineAnimationEasing = 'cubic-bezier(0.4, 0, 0.2, 1)';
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
                    <DotLegend
                        payload={legendPayload}
                        disable={disable}
                        hoveredDataKey={hoveredDataKey}
                        setHoveredDataKey={setHoveredDataKey}
                        generatedClasses={generatedClasses}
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
                                        animationDuration={lineAnimationDuration}
                                        animationEasing={lineAnimationEasing}
                                        dot={
                                            dots && {
                                                fill: lineColor,
                                            }
                                        }
                                        strokeWidth={lineStroke}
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
                                        animationDuration={lineAnimationDuration}
                                        animationEasing={lineAnimationEasing}
                                        dot={
                                            dots && {
                                                fill: lineColor,
                                            }
                                        }
                                        strokeDasharray="3 3"
                                        strokeWidth={lineStroke}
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
                                    animationDuration={lineAnimationDuration}
                                    animationEasing={lineAnimationEasing}
                                    dot={
                                        dots && {
                                            fill: lineColor,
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
                                <CustomReferenceLineLabel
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
                                <CustomReferenceLineLabel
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
