import React from 'react';
import { Box, unstable_composeClasses as composeClasses, useTheme } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import EChartsReact from 'react-echarts-library';
import type {
    EChartsOption,
    CustomSeriesRenderItemAPI,
    CustomSeriesRenderItemParams,
    CustomSeriesRenderItemReturn,
} from 'echarts';
import { ChannelValue, EmptyState } from '@brightlayer-ui/react-components';
import { Description } from '@mui/icons-material';
import { chartUIDark, chartUILight } from '../../tokens';
import {
    clampGradientBarWidth,
    formatHeatmapValue,
    getHeatmapBucketColors,
    getHeatmapColorForValue,
    getHeatmapGradientColors,
    heatmapBaseColor,
    isHexColor,
} from '../shared/heatmap';
import type { CalenderHeatmapChartProps, CalenderHeatmapTooltipContext } from './types';
import {
    CalenderHeatmapChartClasses,
    CalenderHeatmapChartClassKey,
    getCalenderHeatmapChartUtilityClass,
} from './CalenderHeatmapChartClasses';
import {
    CalendarCell,
    CartesianCoordinateSystem,
    getCalendarLegendLabels,
    getCalendarScale,
    getMonthGeometry,
    getMonthWeekCounts,
    getOrdinalDay,
    normalizeCalendarData,
    NormalizedCalendarPoint,
} from './calendarUtils';

const DEFAULT_WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DEFAULT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ROOT_HORIZONTAL_PADDING = 24;
const ROOT_VERTICAL_PADDING = 16;
const MONTH_LABEL_LANE_HEIGHT = 23;
const GRADIENT_GAP = 40;
const GRADIENT_LANE_WIDTH = 73.5;
const DEFAULT_GRADIENT_BAR_WIDTH = 8;

const useUtilityClasses = (
    classes?: Partial<CalenderHeatmapChartClasses>
): Record<CalenderHeatmapChartClassKey, string> =>
    composeClasses(
        {
            root: ['root'],
            chartContainer: ['chartContainer'],
            legend: ['legend'],
            emptyState: ['emptyState'],
        },
        getCalenderHeatmapChartUtilityClass,
        classes
    );

/** Calendar heatmap grouped by month, with Monday-through-Sunday rows. */
export const CalenderHeatmapChart = React.forwardRef<HTMLDivElement, CalenderHeatmapChartProps>((props, ref) => {
    const {
        data,
        year: yearProp,
        legendStyle = 'row',
        legendCount = 4,
        legendBoundaries,
        legendLabels,
        legendColors,
        valueRange,
        color,
        cornerRadius = 1,
        cellGap = 2,
        columnGap = 2,
        xAxisLabelFormatter,
        yAxisLabelFormatter,
        unit = '',
        unitPrefix = false,
        gradientPosition = 'right',
        gradientBarWidth = 8,
        tooltip = true,
        tooltipValueLabel = 'Value',
        tooltipFormatter,
        height = 236,
        width = '100%',
        ariaLabel = 'Calendar heatmap',
        classes: classesProp,
        emptyStateProps,
        sx,
        ...boxProps
    } = props;
    const theme = useTheme();
    const { mode: schemeMode } = useColorScheme();
    const isDark = (schemeMode === 'system' || schemeMode === undefined ? theme.palette.mode : schemeMode) === 'dark';
    const uiColors = isDark ? chartUIDark : chartUILight;
    const classes = useUtilityClasses(classesProp);

    const normalizedData = normalizeCalendarData(data);
    const year = yearProp ?? normalizedData[0]?.date.getFullYear() ?? new Date().getFullYear();
    const yearData = normalizedData.filter((point) => point.date.getFullYear() === year);
    const requestedColor = color?.trim();
    const baseColor =
        requestedColor && isHexColor(requestedColor)
            ? requestedColor
            : isDark
              ? heatmapBaseColor.dark
              : heatmapBaseColor.light;
    const { min, max, count, boundaries } = getCalendarScale(
        yearData.map((point) => point.value),
        valueRange,
        legendCount,
        legendBoundaries
    );
    const valueFormat = { unit, unitPrefix };
    const bucketColors = getHeatmapBucketColors(baseColor, count, legendColors);
    const gradientColors = getHeatmapGradientColors(baseColor, 5, { bucketColors: legendColors, bucketCount: count });
    const rowLabels = legendLabels ?? getCalendarLegendLabels(min, max, count, boundaries, unit, unitPrefix);
    const barWidth = clampGradientBarWidth(gradientBarWidth);
    const gradientLaneWidth = GRADIENT_LANE_WIDTH + barWidth - DEFAULT_GRADIENT_BAR_WIDTH;
    const monthWeekCounts = getMonthWeekCounts(year);
    const calendarCells: CalendarCell[] = yearData.map((point, pointIndex) => {
        const month = point.date.getMonth();
        const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
        return {
            month,
            week: Math.floor((firstWeekday + point.date.getDate() - 1) / 7),
            weekday: (point.date.getDay() + 6) % 7,
            value: point.value,
            pointIndex,
        };
    });
    const calendarSeriesData = calendarCells.map((cell) => [
        cell.month,
        cell.week,
        cell.weekday,
        cell.value,
        cell.pointIndex,
    ]);
    const renderCalendarCell = (
        params: CustomSeriesRenderItemParams,
        api: CustomSeriesRenderItemAPI
    ): CustomSeriesRenderItemReturn => {
        const coordinateSystem = params.coordSys as unknown as CartesianCoordinateSystem;
        const month = Number(api.value(0));
        const week = Number(api.value(1));
        const weekday = Number(api.value(2));
        const value = Number(api.value(3));
        const monthGeometry = getMonthGeometry(month, coordinateSystem.width, monthWeekCounts, columnGap);
        const cellWidth = Math.max(
            0,
            (monthGeometry.width - Math.max(0, cellGap) * (monthWeekCounts[month] - 1)) / monthWeekCounts[month]
        );
        const cellHeight = Math.max(0, (coordinateSystem.height - Math.max(0, cellGap) * 6) / 7);
        return {
            type: 'rect',
            shape: {
                x: coordinateSystem.x + monthGeometry.x + week * (cellWidth + Math.max(0, cellGap)),
                y: coordinateSystem.y + weekday * (cellHeight + Math.max(0, cellGap)),
                width: cellWidth,
                height: cellHeight,
                r: Math.max(0, cornerRadius),
            },
            style: {
                fill: getHeatmapColorForValue(value, {
                    legendStyle,
                    min,
                    max,
                    baseColor,
                    bucketCount: count,
                    bucketBoundaries: boundaries,
                    bucketColors: legendColors,
                }),
            },
        };
    };
    const renderMonthLabel = (
        params: CustomSeriesRenderItemParams,
        api: CustomSeriesRenderItemAPI
    ): CustomSeriesRenderItemReturn => {
        const coordinateSystem = params.coordSys as unknown as CartesianCoordinateSystem;
        const month = Number(api.value(0));
        const monthGeometry = getMonthGeometry(month, coordinateSystem.width, monthWeekCounts, columnGap);
        const defaultLabel = DEFAULT_MONTHS[month];
        return {
            type: 'text',
            x: coordinateSystem.x + monthGeometry.x + monthGeometry.width / 2,
            y: coordinateSystem.y + coordinateSystem.height + 4,
            style: {
                text: xAxisLabelFormatter ? xAxisLabelFormatter(defaultLabel, month) : defaultLabel,
                fill: uiColors.labelColor,
                font: `600 12px ${theme.typography.fontFamily ?? 'Open Sans, sans-serif'}`,
                align: 'center',
                verticalAlign: 'top',
            },
            silent: true,
        };
    };

    const getTooltipContext = (point: NormalizedCalendarPoint): CalenderHeatmapTooltipContext => {
        const weekday = (point.date.getDay() + 6) % 7;
        return {
            date: point.date,
            dateLabel: `${getOrdinalDay(point.date.getDate())} ${new Intl.DateTimeFormat('en-US', { month: 'long' }).format(point.date)}`,
            dayLabel: DEFAULT_WEEKDAYS[weekday],
            value: point.value,
            formattedValue: formatHeatmapValue(point.value, valueFormat),
            color: getHeatmapColorForValue(point.value, {
                legendStyle,
                min,
                max,
                baseColor,
                bucketCount: count,
                bucketBoundaries: boundaries,
                bucketColors: legendColors,
            }),
        };
    };

    const escapeHtml = (value: string): string =>
        value
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');

    const buildTooltipHtml = (context: CalenderHeatmapTooltipContext): string => {
        if (tooltipFormatter) return tooltipFormatter(context);
        const safeUnit = escapeHtml(unit);
        const prefix = unit && unitPrefix ? `<span style="font-weight:300;margin-right:2px">${safeUnit}</span>` : '';
        const suffix = unit && !unitPrefix ? `<span style="font-weight:300;margin-left:2px">${safeUnit}</span>` : '';
        return (
            `<div style="min-width:196px;font-family:${theme.typography.fontFamily ?? 'Open Sans, sans-serif'}">` +
            `<div style="display:flex;justify-content:space-between;gap:24px;font-weight:600;font-size:16px;margin-bottom:12px">` +
            `<span>${escapeHtml(context.dateLabel)}</span><span>${escapeHtml(context.dayLabel)}</span></div>` +
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:24px">` +
            `<span style="display:flex;align-items:center;gap:8px">` +
            `<span style="width:12px;height:12px;border-radius:50%;background:${escapeHtml(context.color)};display:inline-block"></span>` +
            `<span style="font-size:16px">${escapeHtml(tooltipValueLabel)}</span></span>` +
            `<span style="font-size:16px">${prefix}<span style="font-weight:600">${context.value.toLocaleString('en-US')}</span>${suffix}</span>` +
            `</div></div>`
        );
    };

    const calendarOption: EChartsOption = {
        animation: false,
        backgroundColor: 'transparent',
        aria: { enabled: true, label: { description: ariaLabel } },
        grid: { left: 86, right: 0, top: 0, bottom: MONTH_LABEL_LANE_HEIGHT, containLabel: false },
        tooltip: {
            show: tooltip,
            trigger: 'item',
            backgroundColor: uiColors.tooltipBg,
            borderColor: uiColors.tooltipBorder,
            borderWidth: 1,
            padding: [16, 20],
            textStyle: { color: uiColors.tooltipText, fontFamily: theme.typography.fontFamily },
            extraCssText:
                'border-radius:8px;box-shadow:0 3px 5px -1px rgba(0,0,0,0.2),0 6px 10px rgba(0,0,0,0.14),0 1px 18px rgba(0,0,0,0.12);',
            formatter: (params: unknown): string => {
                const value = (params as { value?: number[] }).value;
                const point = value ? yearData[value[4]] : undefined;
                return point ? buildTooltipHtml(getTooltipContext(point)) : '';
            },
        },
        xAxis: { type: 'value', min: 0, max: 1, show: false },
        yAxis: {
            type: 'category',
            data: DEFAULT_WEEKDAYS,
            inverse: true,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: {
                color: uiColors.labelColor,
                fontFamily: theme.typography.fontFamily,
                fontSize: 14,
                fontWeight: 600,
                margin: 8,
                formatter: yAxisLabelFormatter
                    ? (label: string, index: number): string => yAxisLabelFormatter(label, index)
                    : undefined,
            },
        },
        series: [
            {
                type: 'custom',
                coordinateSystem: 'cartesian2d',
                renderItem: renderCalendarCell,
                data: calendarSeriesData,
                encode: { tooltip: 3 },
            },
            {
                type: 'custom',
                coordinateSystem: 'cartesian2d',
                renderItem: renderMonthLabel,
                data: DEFAULT_MONTHS.map((_, month) => [month]),
                silent: true,
                clip: false,
                tooltip: { show: false },
            },
        ],
    };

    const legend =
        legendStyle === 'row' ? (
            <Box
                className={classes.legend}
                sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '20px', pb: '8px', mb: '4px' }}
            >
                {[...bucketColors].reverse().map((legendColor, index) => (
                    <Box key={`${legendColor}-${index}`} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Box
                            sx={{
                                width: 24,
                                height: 24,
                                flex: '0 0 24px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: legendColor }} />
                        </Box>
                        <Box
                            component="span"
                            sx={{
                                maxWidth: 160,
                                color: uiColors.legendTextColor,
                                fontSize: 16,
                                fontWeight: 400,
                                lineHeight: 'normal',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {rowLabels[index] ?? ''}
                        </Box>
                    </Box>
                ))}
            </Box>
        ) : null;

    if (yearData.length === 0) {
        return (
            <Box
                ref={ref}
                className={classes.root}
                sx={{ width, height, display: 'flex', alignItems: 'center', justifyContent: 'center', ...sx }}
                {...boxProps}
            >
                <Box className={classes.emptyState}>
                    <EmptyState
                        title="No Data Available"
                        description="There is no data to display for this chart."
                        icon={<Description />}
                        {...emptyStateProps}
                    />
                </Box>
            </Box>
        );
    }

    return (
        <Box
            ref={ref}
            className={classes.root}
            sx={{
                position: 'relative',
                boxSizing: 'border-box',
                width,
                height,
                p: `${ROOT_VERTICAL_PADDING}px ${ROOT_HORIZONTAL_PADDING}px`,
                display: 'flex',
                flexDirection: 'column',
                fontFamily: theme.typography.fontFamily,
                ...sx,
            }}
            {...boxProps}
        >
            {legend}
            <Box
                sx={{
                    display: 'flex',
                    flex: 1,
                    minHeight: 0,
                    gap: legendStyle === 'gradient' ? `${GRADIENT_GAP}px` : 2,
                    flexDirection: gradientPosition === 'left' ? 'row-reverse' : 'row',
                }}
            >
                <EChartsReact
                    className={classes.chartContainer}
                    option={calendarOption}
                    role="img"
                    aria-label={ariaLabel}
                    style={{ width: '100%', height: '100%' }}
                    replaceMerge={['series']}
                />
                {legendStyle === 'gradient' && (
                    <Box
                        className={classes.legend}
                        sx={{
                            display: 'flex',
                            flex: `0 0 ${gradientLaneWidth}px`,
                            width: gradientLaneWidth,
                            gap: 0.75,
                            height: `calc(100% - ${MONTH_LABEL_LANE_HEIGHT}px)`,
                        }}
                    >
                        <Box
                            sx={{
                                width: barWidth,
                                flexShrink: 0,
                                height: '100%',
                                borderRadius: `${barWidth / 2}px`,
                                background: `linear-gradient(to bottom, ${[...gradientColors].reverse().join(', ')})`,
                            }}
                        />
                        <Box
                            sx={{
                                display: 'flex',
                                width: 59.5,
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                color: uiColors.labelColor,
                            }}
                        >
                            {[max, min].map((value) => (
                                <ChannelValue
                                    key={value}
                                    value={value.toLocaleString('en-US')}
                                    units={unit}
                                    prefix={unitPrefix}
                                    fontSize={14}
                                    unitSpace="auto"
                                    color={uiColors.labelColor}
                                />
                            ))}
                        </Box>
                    </Box>
                )}
            </Box>
        </Box>
    );
});

CalenderHeatmapChart.displayName = 'CalenderHeatmapChart';
