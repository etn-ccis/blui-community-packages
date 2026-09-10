import React from 'react';
import { Box, useTheme, unstable_composeClasses as composeClasses } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import EChartsReact from 'react-echarts-library';
import type {
    EChartsOption,
    CustomSeriesRenderItemAPI,
    CustomSeriesRenderItemParams,
    CustomSeriesRenderItemReturn,
} from 'echarts';
import { chartMotion, chartUILight, chartUIDark } from '../../tokens';
import {
    buildHeatmapVisualMap,
    clampGradientBarWidth,
    formatHeatmapValue,
    getHeatmapColorForValue,
    getHeatmapGradientColors,
    heatmapBaseColor,
    isHexColor,
} from '../shared/heatmap';
import { BarColumnHeatmapChartProps, BarColumnHeatmapTooltipContext } from './types';
import {
    BarColumnHeatmapChartClasses,
    BarColumnHeatmapChartClassKey,
    getBarColumnHeatmapChartUtilityClass,
} from './BarColumnHeatmapChartClasses';
import { ChannelValue, EmptyState } from '@brightlayer-ui/react-components';
import { Description } from '@mui/icons-material';

const escapeHtml = (value: string): string =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const useUtilityClasses = (ownerState: {
    classes?: Partial<BarColumnHeatmapChartClasses>;
}): Record<BarColumnHeatmapChartClassKey, string> => {
    const { classes } = ownerState;
    const slots = {
        root: ['root'],
        chartContainer: ['chartContainer'],
        emptyState: ['emptyState'],
    };
    return composeClasses(slots, getBarColumnHeatmapChartUtilityClass, classes);
};

/** Unique values from `data[key]`, preserving first-seen order. */
const uniqueInOrder = (data: Array<Record<string, string | number>>, key: string): Array<string | number> => {
    const seen = new Set<string | number>();
    const result: Array<string | number> = [];
    data.forEach((item) => {
        const value = item[key];
        if (!seen.has(value)) {
            seen.add(value);
            result.push(value);
        }
    });
    return result;
};

/**
 * BarColumnHeatmapChart
 *
 * A grid heatmap that compares value intensity across two categorical
 * dimensions (e.g. day-of-week × time-of-day). Each cell is a rounded bar whose
 * color encodes its value. Two legend styles are supported — a discrete `row`
 * legend and a continuous `gradient` bar — and both light and dark color
 * schemes are handled automatically.
 *
 * Built on ECharts; the color scale and legend logic live in `../shared/heatmap`
 * so they can be reused by the upcoming Calendar Heatmap.
 */
export const BarColumnHeatmapChart = React.forwardRef<HTMLDivElement, BarColumnHeatmapChartProps>((props, ref) => {
    const {
        data,
        xAxisLabels,
        yAxisLabels,
        xAxisTooltipLabels,
        xAxisLabelFormatter,
        yAxisLabelFormatter,
        legendStyle = 'row',
        bucketCount,
        bucketColors,
        bucketBoundaries,
        legendLabels,
        color,
        cornerRadius = 1,
        cellHeight = 8.75,
        columnGap = 24,
        cellGap = 12,
        valueRange,
        unit = '',
        unitPrefix = false,
        gradientBarWidth = 8,
        gradientPosition = 'right',
        gradientGap: gradientGapProp = 40,
        tooltip = true,
        tooltipValueLabel,
        tooltipFormatter,
        height,
        width = '100%',
        ariaLabel = 'Bar column heatmap',
        classes: classesProp,
        emptyStateProps,
    } = props;

    const composedClasses = useUtilityClasses({ classes: classesProp });
    const theme = useTheme();
    const { mode: schemeMode } = useColorScheme();
    // `useColorScheme` reports `undefined`/`'system'` before hydration; fall back
    // to the theme's palette mode so the first paint still picks correct colors.
    const isDark = (schemeMode === 'system' || schemeMode === undefined ? theme.palette.mode : schemeMode) === 'dark';

    const requestedColor = color?.trim();
    const baseColor =
        requestedColor && isHexColor(requestedColor)
            ? requestedColor
            : isDark
              ? heatmapBaseColor.dark
              : heatmapBaseColor.light;
    const chartUIColors = isDark ? chartUIDark : chartUILight;
    const labelColor = chartUIColors.labelColor;
    const legendTextColor = chartUIColors.legendTextColor;
    const tooltipBg = chartUIColors.tooltipBg;
    const tooltipTextColor = chartUIColors.tooltipText;
    const tooltipBorder = chartUIColors.tooltipBorder;
    const fontFamily = theme.typography.fontFamily ?? 'Open Sans, sans-serif';

    const isEmpty = !data || data.length === 0;

    const xLabels = xAxisLabels ?? uniqueInOrder(data ?? [], 'x');
    const yLabels = yAxisLabels ?? uniqueInOrder(data ?? [], 'y');
    const xTooltipLabels = xAxisTooltipLabels ?? xLabels;

    const xIndex = new Map(xLabels.map((label, index) => [label, index]));
    const yIndex = new Map(yLabels.map((label, index) => [label, index]));

    const valueFormat = { unit, unitPrefix };

    const rangeMin = valueRange?.[0];
    const rangeMax = valueRange?.[1];
    const hasValueRange = rangeMin !== undefined && rangeMax !== undefined;
    const filteredData = hasValueRange
        ? (data ?? []).filter((point) => point.value >= rangeMin && point.value <= rangeMax)
        : (data ?? []);

    const seriesData = filteredData
        .map((point) => {
            const cx = xIndex.get(point.x);
            const cy = yIndex.get(point.y);
            if (cx === undefined || cy === undefined) return null;
            return [cx, cy, point.value];
        })
        .filter((entry): entry is number[] => entry !== null);

    const values = seriesData.map((entry) => entry[2]);
    const dataMin = values.length ? Math.min(...values) : 0;
    const dataMax = values.length ? Math.max(...values) : 1;
    const min = hasValueRange ? rangeMin : dataMin;
    const max = hasValueRange ? rangeMax : dataMax;

    const renderItem = (
        _params: CustomSeriesRenderItemParams,
        api: CustomSeriesRenderItemAPI
    ): CustomSeriesRenderItemReturn => {
        const coord = api.coord([api.value(0), api.value(1)]);
        const size = api.size?.([1, 1]) as number[];
        const cellWidth = Math.max(0, size[0] - columnGap);
        const renderedCellHeight = Math.max(0, Math.min(cellHeight, size[1] - cellGap));
        return {
            type: 'rect',
            shape: {
                x: coord[0] - cellWidth / 2,
                y: coord[1] - renderedCellHeight / 2,
                width: cellWidth,
                height: renderedCellHeight,
                r: cornerRadius,
            },
            style: { fill: api.visual('color') },
        };
    };

    // Reserve side space only for the active gradient legend; row mode uses the full plot width.
    const hasGradientLegend = legendStyle === 'gradient';
    const reserveGradientLeft = gradientPosition === 'left';
    const gradientWidth = clampGradientBarWidth(gradientBarWidth);
    const defaultGradientGap = 40;
    const gradientGap = Math.max(0, gradientGapProp);
    const gradientLabelGap = 6;
    const defaultGradientLabelWidth = 56;
    // Keep the plot in a fixed Figma-sized lane. A smaller gap gives its released
    // space to endpoint labels; a larger gap intentionally lets the legend overflow.
    const gradientSideReserve = defaultGradientGap + gradientWidth + gradientLabelGap + defaultGradientLabelWidth;
    // Category centers sit half a `columnGap` in from each grid edge. Include
    // that outer margin in the legend offset so gradientGap measures from the
    // visible cell edge while the heatmap grid remains stationary.
    const outerCellMargin = columnGap / 2;
    const gradientBarOffset = gradientSideReserve - gradientGap - gradientWidth + outerCellMargin;
    const gradientLabelWidth = Math.max(0, gradientBarOffset - gradientLabelGap);
    const gridLeft = hasGradientLegend && reserveGradientLeft ? gradientSideReserve : 8;
    const gridRight = hasGradientLegend && !reserveGradientLeft ? gradientSideReserve : 16;
    const gridTop = 44;
    const gridBottom = 8;
    const xAxisLabelHeight = 20;
    const plotHeight = yLabels.length * (cellHeight + cellGap);
    const gridHeight = plotHeight + xAxisLabelHeight;
    const chartHeight = height ?? gridTop + gridHeight + gridBottom;
    // The visible gap between a y-axis label and the first cell is
    // `axisLabel.margin + columnGap / 2`; offset the margin so it stays 8px (Figma).
    const yAxisLabelMargin = 8 - columnGap / 2;
    // Nudge the legend right so the first swatch sits above the y-axis label's
    // second digit (e.g. above the `2` of `12 AM`), matching the Figma layout.
    const legendLeft = gridLeft + 8;

    const visualMap = buildHeatmapVisualMap({
        legendStyle,
        min,
        max,
        baseColor,
        bucketCount,
        bucketBoundaries,
        bucketColors,
        legendLabels,
        textColor: legendTextColor,
        fontFamily,
        valueFormat,
        gradientBarWidth,
        gradientBarHeight: Math.max(80, chartHeight - gridTop - gridBottom - 32),
        gradientPosition,
        legendLeft,
    });
    if (legendStyle === 'gradient') visualMap.show = false;

    const gradientBucketCount = bucketBoundaries?.filter(Number.isFinite).length
        ? bucketBoundaries.filter(Number.isFinite).length + 1
        : bucketCount;
    const gradientColors = getHeatmapGradientColors(baseColor, 5, { bucketColors, bucketCount: gradientBucketCount });
    const gradientLegend =
        legendStyle === 'gradient'
            ? {
                  type: 'group' as const,
                  top: gridTop,
                  ...(gradientPosition === 'right' ? { right: gradientBarOffset } : { left: gradientBarOffset }),
                  children: [
                      {
                          type: 'rect' as const,
                          shape: {
                              x: 0,
                              y: 0,
                              width: gradientWidth,
                              height: plotHeight,
                              r: gradientWidth / 2,
                          },
                          style: {
                              fill: {
                                  type: 'linear' as const,
                                  x: 0,
                                  y: 0,
                                  x2: 0,
                                  y2: 1,
                                  colorStops: [...gradientColors].reverse().map((gradientColor, index, colors) => ({
                                      offset: index / (colors.length - 1),
                                      color: gradientColor,
                                  })),
                              },
                          },
                          silent: true,
                      },
                  ],
              }
            : undefined;

    const gradientLegendLabels =
        legendStyle === 'gradient' ? (
            <Box
                aria-hidden
                sx={{
                    position: 'absolute',
                    top: gridTop,
                    width: gradientLabelWidth,
                    height: plotHeight,
                    pointerEvents: 'none',
                    overflow: 'hidden',
                    ...(gradientPosition === 'right'
                        ? { left: `calc(100% - ${gradientBarOffset}px + ${gradientLabelGap}px)` }
                        : { right: `calc(100% - ${gradientBarOffset}px + ${gradientLabelGap}px)` }),
                }}
            >
                {[max, min].map((value, index) => (
                    <Box
                        key={`${index}-${value}`}
                        sx={{
                            position: 'absolute',
                            top: index === 0 ? 0 : 'auto',
                            bottom: index === 0 ? 'auto' : 0,
                            width: '100%',
                            textAlign: gradientPosition === 'right' ? 'left' : 'right',
                            '& .BluiChannelValue-root': {
                                display: 'block',
                                width: '100%',
                                minWidth: 0,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            },
                            '& .BluiChannelValue-root > *': {
                                display: 'inline',
                            },
                        }}
                    >
                        <ChannelValue
                            value={value.toLocaleString('en-US')}
                            units={unit}
                            prefix={unitPrefix}
                            fontSize={14}
                            unitSpace="auto"
                            color={labelColor}
                        />
                    </Box>
                ))}
            </Box>
        ) : null;

    const buildTooltipHtml = (context: BarColumnHeatmapTooltipContext): string => {
        if (tooltipFormatter) return tooltipFormatter(context);
        const numberText = escapeHtml(context.value.toLocaleString('en-US'));
        const safeUnit = escapeHtml(unit);
        const safeLabel = tooltipValueLabel ? escapeHtml(tooltipValueLabel) : '';
        const safeColor = escapeHtml(context.color);
        const prefixHtml =
            unit && unitPrefix ? `<span style="font-weight:300;margin-right:2px">${safeUnit}</span>` : '';
        const suffixHtml =
            unit && !unitPrefix ? `<span style="font-weight:300;margin-left:2px">${safeUnit}</span>` : '';
        return (
            `<div style="min-width:196px;font-family:${fontFamily}">` +
            `<div style="display:flex;justify-content:space-between;gap:24px;font-weight:600;font-size:16px;margin-bottom:12px">` +
            `<span>${escapeHtml(context.xLabel)}</span><span>${escapeHtml(context.yLabel)}</span></div>` +
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:24px">` +
            `<span style="display:flex;align-items:center;gap:8px">` +
            `<span style="width:12px;height:12px;border-radius:50%;background:${safeColor};display:inline-block"></span>` +
            `${tooltipValueLabel ? `<span style="font-size:16px">${safeLabel}</span>` : ''}` +
            `</span>` +
            `<span style="font-size:16px">${prefixHtml}<span style="font-weight:600">${numberText}</span>${suffixHtml}</span>` +
            `</div></div>`
        );
    };

    const option: EChartsOption = {
        backgroundColor: 'transparent',
        aria: { enabled: true, label: { description: ariaLabel } },
        grid: {
            left: gridLeft,
            right: gridRight,
            top: gridTop,
            bottom: gridBottom,
            height: gridHeight,
            containLabel: true,
        },
        graphic: gradientLegend,
        tooltip: {
            show: tooltip,
            trigger: 'item',
            backgroundColor: tooltipBg,
            borderColor: tooltipBorder,
            borderWidth: 1,
            padding: [16, 24],
            textStyle: { color: tooltipTextColor, fontFamily },
            extraCssText:
                'border-radius:8px;box-shadow:0 3px 5px -1px rgba(0,0,0,0.2),0 6px 10px rgba(0,0,0,0.14),0 1px 18px rgba(0,0,0,0.12);',
            formatter: (params: unknown): string => {
                const value = (params as { value: number[] }).value;
                const rawValue = value[2];
                return buildTooltipHtml({
                    xLabel: String(xTooltipLabels[value[0]] ?? xLabels[value[0]] ?? ''),
                    yLabel: String(yLabels[value[1]] ?? ''),
                    value: rawValue,
                    formattedValue: formatHeatmapValue(rawValue, valueFormat),
                    color: getHeatmapColorForValue(rawValue, {
                        legendStyle,
                        min,
                        max,
                        baseColor,
                        bucketCount,
                        bucketColors,
                        bucketBoundaries,
                    }),
                });
            },
        },
        visualMap,
        xAxis: {
            type: 'category',
            data: xLabels.map(String),
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: {
                color: labelColor,
                fontFamily,
                fontSize: 14,
                fontWeight: 600,
                formatter: xAxisLabelFormatter
                    ? (label: string, index: number): string => xAxisLabelFormatter(label, index)
                    : undefined,
            },
        },
        yAxis: {
            type: 'category',
            data: yLabels.map(String),
            inverse: true,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: {
                color: labelColor,
                fontFamily,
                fontSize: 14,
                fontWeight: 600,
                margin: yAxisLabelMargin,
                formatter: (label: string, index: number): string => {
                    if (yAxisLabelFormatter) return yAxisLabelFormatter(label, index);
                    const spaceIndex = label.indexOf(' ');
                    if (spaceIndex < 0) return label;
                    return `{head|${label.slice(0, spaceIndex)}} {tail|${label.slice(spaceIndex + 1)}}`;
                },
                rich: {
                    head: { color: labelColor, fontFamily, fontSize: 14, fontWeight: 600 },
                    tail: { color: labelColor, fontFamily, fontSize: 14, fontWeight: 300 },
                },
            },
        },
        series: [
            {
                type: 'custom',
                coordinateSystem: 'cartesian2d',
                renderItem,
                encode: { x: 0, y: 1, tooltip: 2 },
                data: seriesData,
                animationDuration: chartMotion.duration.barEntry,
                animationEasing: 'cubicOut',
            },
        ],
    };

    if (isEmpty) {
        return (
            <Box
                ref={ref}
                className={composedClasses.root}
                sx={{
                    width: '100%',
                    height: chartHeight,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <EmptyState
                    title={'No Data Available'}
                    description="There is no data to display for this chart."
                    icon={<Description />}
                    {...emptyStateProps}
                />
            </Box>
        );
    }

    return (
        <Box ref={ref} className={composedClasses.root} sx={{ position: 'relative', width, height: chartHeight }}>
            <EChartsReact
                className={composedClasses.chartContainer}
                option={option}
                style={{ width: '100%', height: '100%' }}
                replaceMerge={['visualMap', 'graphic']}
            />
            {gradientLegendLabels}
        </Box>
    );
});

BarColumnHeatmapChart.displayName = 'BarColumnHeatmapChart';
