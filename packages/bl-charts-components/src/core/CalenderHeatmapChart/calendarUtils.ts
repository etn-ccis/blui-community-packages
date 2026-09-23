import { normalizeHeatmapBucketCount } from '../shared/heatmap';
import type { CalenderHeatmapDataPoint } from './types';

export type NormalizedCalendarPoint = { date: Date; value: number };
export type CalendarCell = { month: number; week: number; weekday: number; value: number; pointIndex: number };
export type CartesianCoordinateSystem = { x: number; y: number; width: number; height: number };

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

export const getOrdinalDay = (day: number): string => {
    if (day % 100 >= 11 && day % 100 <= 13) return `${day}th`;
    return `${day}${day % 10 === 1 ? 'st' : day % 10 === 2 ? 'nd' : day % 10 === 3 ? 'rd' : 'th'}`;
};

export const normalizeCalendarData = (data: CalenderHeatmapDataPoint[]): NormalizedCalendarPoint[] =>
    data.reduce<NormalizedCalendarPoint[]>((points, point) => {
        const date = parseDate(point.date);
        if (date && Number.isFinite(point.value)) points.push({ date, value: point.value });
        return points;
    }, []);

export const getCalendarScale = (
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

export const getCalendarLegendLabels = (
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

export const getMonthWeekCounts = (year: number): number[] =>
    Array.from({ length: 12 }, (_, month) => {
        const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
        return Math.ceil((firstWeekday + new Date(year, month + 1, 0).getDate()) / 7);
    });

export const getMonthGeometry = (
    month: number,
    plotWidth: number,
    weekCounts: number[],
    columnGap: number
): { x: number; width: number } => {
    const totalWeeks = weekCounts.reduce((sum, weeks) => sum + weeks, 0);
    const gap = Math.max(0, columnGap);
    const availableWidth = Math.max(0, plotWidth - gap * 11);
    const precedingWeeks = weekCounts.slice(0, month).reduce((sum, weeks) => sum + weeks, 0);
    return {
        x: (availableWidth * precedingWeeks) / totalWeeks + month * gap,
        width: (availableWidth * weekCounts[month]) / totalWeeks,
    };
};
