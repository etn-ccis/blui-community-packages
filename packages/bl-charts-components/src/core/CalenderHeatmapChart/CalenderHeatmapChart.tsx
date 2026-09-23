import React from 'react';
import { Box, unstable_composeClasses as composeClasses, useTheme } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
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
    normalizeHeatmapBucketCount,
} from '../shared/heatmap';
import type { CalenderHeatmapChartProps, CalenderHeatmapDataPoint, CalenderHeatmapTooltipContext } from './types';
import {
    CalenderHeatmapChartClasses,
    CalenderHeatmapChartClassKey,
    getCalenderHeatmapChartUtilityClass,
} from './CalenderHeatmapChartClasses';

const DEFAULT_WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DEFAULT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_LABEL_LANE_HEIGHT = 23;

type NormalizedPoint = { date: Date; value: number; key: string };
type ActiveTooltip = CalenderHeatmapTooltipContext & { left: number; top: number };

const useUtilityClasses = (
    classes?: Partial<CalenderHeatmapChartClasses>
): Record<CalenderHeatmapChartClassKey, string> =>
    composeClasses(
        {
            root: ['root'],
            chartContainer: ['chartContainer'],
            legend: ['legend'],
            tooltip: ['tooltip'],
            emptyState: ['emptyState'],
        },
        getCalenderHeatmapChartUtilityClass,
        classes
    );

const parseDate = (value: Date | string | number): Date | null => {
    if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : new Date(value.getTime());
    if (typeof value === 'string') {
        const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
        if (isoDate) {
            const parsed = new Date(Number(isoDate[1]), Number(isoDate[2]) - 1, Number(isoDate[3]));
            return Number.isNaN(parsed.getTime()) ? null : parsed;
        }
    }
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const twoDigits = (value: number): string => (value < 10 ? `0${value}` : String(value));

const dateKey = (date: Date): string =>
    `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;

const getOrdinal = (day: number): string => {
    if (day % 100 >= 11 && day % 100 <= 13) return `${day}th`;
    return `${day}${day % 10 === 1 ? 'st' : day % 10 === 2 ? 'nd' : day % 10 === 3 ? 'rd' : 'th'}`;
};

const normalizeData = (data: CalenderHeatmapDataPoint[]): NormalizedPoint[] =>
    data.reduce<NormalizedPoint[]>((points, point) => {
        const date = parseDate(point.date);
        if (date && Number.isFinite(point.value)) points.push({ date, value: point.value, key: dateKey(date) });
        return points;
    }, []);

const getScale = (
    values: number[],
    valueRange: readonly [number, number] | undefined,
    legendCount: number | undefined,
    legendBoundaries: number[] | undefined
): { min: number; max: number; count: number; boundaries: number[] } => {
    const dataMin = Math.min(...values);
    const dataMax = Math.max(...values);
    const requestedMin = valueRange?.[0];
    const requestedMax = valueRange?.[1];
    const min = Number.isFinite(requestedMin) ? requestedMin! : dataMin;
    const max = Number.isFinite(requestedMax) ? requestedMax! : dataMax;
    const boundaries = legendBoundaries?.filter(Number.isFinite).sort((a, b) => a - b) ?? [];
    const count = boundaries.length > 0 ? boundaries.length + 1 : normalizeHeatmapBucketCount(legendCount ?? 4);
    return { min: Math.min(min, max), max: Math.max(min, max), count, boundaries };
};

const getDefaultLegendLabels = (
    min: number,
    max: number,
    count: number,
    boundaries: number[],
    unit: string,
    unitPrefix: boolean
): string[] => {
    const resolved = boundaries.length
        ? boundaries
        : Array.from({ length: count - 1 }, (_, index) => min + ((max - min) / count) * (index + 1));
    const format = (value: number): string =>
        `${unitPrefix ? unit : ''}${Math.round(value).toLocaleString('en-US')}${unitPrefix ? '' : unit}`;
    return Array.from({ length: count }, (_, highIndex) => {
        const index = count - 1 - highIndex;
        if (count === 1) return `${format(min)}-${format(max)}`;
        if (index === count - 1) return `>${format(resolved[index - 1])}`;
        if (index === 0) return `<${format(resolved[0])}`;
        return `${format(resolved[index - 1])}-${format(resolved[index])}`;
    });
};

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
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const [activeTooltip, setActiveTooltip] = React.useState<ActiveTooltip | null>(null);
    const setRootRef = React.useCallback(
        (node: HTMLDivElement | null): void => {
            rootRef.current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref) ref.current = node;
        },
        [ref]
    );

    const normalizedData = normalizeData(data);
    const year = yearProp ?? normalizedData[0]?.date.getFullYear() ?? new Date().getFullYear();
    const yearData = normalizedData.filter((point) => point.date.getFullYear() === year);
    const valueByDate = new Map(yearData.map((point) => [point.key, point]));
    const requestedColor = color?.trim();
    const baseColor =
        requestedColor && isHexColor(requestedColor)
            ? requestedColor
            : isDark
              ? heatmapBaseColor.dark
              : heatmapBaseColor.light;
    const { min, max, count, boundaries } = getScale(
        yearData.map((point) => point.value),
        valueRange,
        legendCount,
        legendBoundaries
    );
    const valueFormat = { unit, unitPrefix };
    const bucketColors = getHeatmapBucketColors(baseColor, count, legendColors);
    const gradientColors = getHeatmapGradientColors(baseColor, 5, { bucketColors: legendColors, bucketCount: count });
    const rowLabels = legendLabels ?? getDefaultLegendLabels(min, max, count, boundaries, unit, unitPrefix);
    const barWidth = clampGradientBarWidth(gradientBarWidth);

    const showTooltip = (
        event: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>,
        point: NormalizedPoint
    ): void => {
        if (!tooltip || !rootRef.current) return;
        const cell = event.currentTarget.getBoundingClientRect();
        const root = rootRef.current.getBoundingClientRect();
        const dayIndex = (point.date.getDay() + 6) % 7;
        setActiveTooltip({
            date: point.date,
            dateLabel: `${getOrdinal(point.date.getDate())} ${new Intl.DateTimeFormat('en-US', { month: 'long' }).format(point.date)}`,
            dayLabel: DEFAULT_WEEKDAYS[dayIndex],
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
            left: cell.left - root.left + cell.width / 2,
            top: cell.top - root.top,
        });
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
                ref={setRootRef}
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

    const calendar = (
        <Box
            className={classes.chartContainer}
            role="img"
            aria-label={ariaLabel}
            sx={{ display: 'flex', flex: 1, minHeight: 0, columnGap: '8px', overflowX: 'auto', alignItems: 'stretch' }}
        >
            <Box
                sx={{
                    width: 78,
                    flex: '0 0 78px',
                    display: 'grid',
                    height: `calc(100% - ${MONTH_LABEL_LANE_HEIGHT}px)`,
                    gridTemplateRows: 'repeat(7, minmax(0, 1fr))',
                    rowGap: `${Math.max(0, cellGap)}px`,
                }}
            >
                {DEFAULT_WEEKDAYS.map((_, index) => (
                    <Box
                        key={index}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            color: uiColors.labelColor,
                            fontSize: 14,
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {yAxisLabelFormatter
                            ? yAxisLabelFormatter(DEFAULT_WEEKDAYS[index], index)
                            : DEFAULT_WEEKDAYS[index]}
                    </Box>
                ))}
            </Box>
            <Box sx={{ display: 'flex', flex: 1, minWidth: 0, gap: `${Math.max(0, columnGap)}px` }}>
                {Array.from({ length: 12 }, (_monthValue, month) => {
                    const firstDay = new Date(year, month, 1);
                    const daysInMonth = new Date(year, month + 1, 0).getDate();
                    const firstRow = (firstDay.getDay() + 6) % 7;
                    const weekCount = Math.ceil((firstRow + daysInMonth) / 7);
                    return (
                        <Box
                            key={month}
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                flexGrow: weekCount,
                                flexBasis: 0,
                                minWidth: 0,
                                gap: 0.5,
                            }}
                        >
                            <Box
                                sx={{
                                    display: 'grid',
                                    flex: 1,
                                    minHeight: 0,
                                    gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))`,
                                    gridTemplateRows: 'repeat(7, minmax(0, 1fr))',
                                    gap: `${Math.max(0, cellGap)}px`,
                                }}
                            >
                                {Array.from({ length: daysInMonth }, (_dayValue, dayOffset) => {
                                    const date = new Date(year, month, dayOffset + 1);
                                    const row = (date.getDay() + 6) % 7;
                                    const column = Math.floor((firstRow + dayOffset) / 7);
                                    const point = valueByDate.get(dateKey(date));
                                    if (!point) return null;
                                    const cellColor = getHeatmapColorForValue(point.value, {
                                        legendStyle,
                                        min,
                                        max,
                                        baseColor,
                                        bucketCount: count,
                                        bucketBoundaries: boundaries,
                                        bucketColors: legendColors,
                                    });
                                    return (
                                        <Box
                                            component="button"
                                            type="button"
                                            key={point.key}
                                            aria-label={`${DEFAULT_WEEKDAYS[row]}, ${point.date.toLocaleDateString('en-US')}: ${formatHeatmapValue(point.value, valueFormat)}`}
                                            onMouseEnter={(event) => showTooltip(event, point)}
                                            onMouseLeave={() => setActiveTooltip(null)}
                                            onFocus={(event) => showTooltip(event, point)}
                                            onBlur={() => setActiveTooltip(null)}
                                            sx={{
                                                gridColumn: column + 1,
                                                gridRow: row + 1,
                                                width: '100%',
                                                height: '100%',
                                                minWidth: 0,
                                                border: 0,
                                                p: 0,
                                                bgcolor: cellColor,
                                                borderRadius: `${Math.max(0, cornerRadius)}px`,
                                                cursor: tooltip ? 'pointer' : 'default',
                                                '&:focus-visible': {
                                                    outline: `2px solid ${uiColors.labelColor}`,
                                                    outlineOffset: 1,
                                                },
                                            }}
                                        />
                                    );
                                })}
                            </Box>
                            <Box
                                sx={{
                                    color: uiColors.labelColor,
                                    fontSize: 12,
                                    fontWeight: 600,
                                    lineHeight: '16px',
                                    textAlign: 'center',
                                }}
                            >
                                {xAxisLabelFormatter
                                    ? xAxisLabelFormatter(DEFAULT_MONTHS[month], month)
                                    : DEFAULT_MONTHS[month]}
                            </Box>
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );

    return (
        <Box
            ref={setRootRef}
            className={classes.root}
            sx={{
                position: 'relative',
                boxSizing: 'border-box',
                width,
                height,
                p: '16px 24px',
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
                    gap: legendStyle === 'gradient' ? '40px' : 2,
                    flexDirection: gradientPosition === 'left' ? 'row-reverse' : 'row',
                }}
            >
                {calendar}
                {legendStyle === 'gradient' && (
                    <Box
                        className={classes.legend}
                        sx={{
                            display: 'flex',
                            flex: '0 0 73.5px',
                            width: 73.5,
                            gap: 0.75,
                            height: `calc(100% - ${MONTH_LABEL_LANE_HEIGHT}px)`,
                        }}
                    >
                        <Box
                            sx={{
                                width: barWidth,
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
            {activeTooltip && (
                <Box
                    className={classes.tooltip}
                    role="tooltip"
                    sx={{
                        position: 'absolute',
                        zIndex: 2,
                        left: activeTooltip.left,
                        top: activeTooltip.top,
                        transform: 'translate(-50%, calc(-100% - 8px))',
                        minWidth: 196,
                        p: '16px 20px',
                        borderRadius: 1,
                        bgcolor: uiColors.tooltipBg,
                        color: uiColors.tooltipText,
                        border: `1px solid ${uiColors.tooltipBorder}`,
                        boxShadow: 6,
                        pointerEvents: 'none',
                    }}
                >
                    {tooltipFormatter ? (
                        tooltipFormatter(activeTooltip)
                    ) : (
                        <>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    gap: 3,
                                    mb: 1.5,
                                    fontSize: 16,
                                    fontWeight: 600,
                                }}
                            >
                                <span>{activeTooltip.dateLabel}</span>
                                <span>{activeTooltip.dayLabel}</span>
                            </Box>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    gap: 3,
                                    fontSize: 16,
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Box
                                        sx={{
                                            width: 12,
                                            height: 12,
                                            borderRadius: '50%',
                                            bgcolor: activeTooltip.color,
                                        }}
                                    />
                                    <span>{tooltipValueLabel}</span>
                                </Box>
                                <ChannelValue
                                    value={activeTooltip.value.toLocaleString('en-US')}
                                    units={unit}
                                    prefix={unitPrefix}
                                    fontSize={16}
                                    unitSpace="auto"
                                    color={uiColors.tooltipText}
                                />
                            </Box>
                        </>
                    )}
                </Box>
            )}
        </Box>
    );
});

CalenderHeatmapChart.displayName = 'CalenderHeatmapChart';
