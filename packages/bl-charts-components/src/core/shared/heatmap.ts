import { BLUIColors } from '@brightlayer-ui/colors';
import type { VisualMapComponentOption } from 'echarts';
import { dataVisLightPalette } from '../../tokens';

/**
 * Shared heatmap utilities.
 *
 * These helpers are intentionally chart-agnostic so they can be reused by both
 * `BarColumnHeatmapChart` and the upcoming Calendar Heatmap. They cover the two
 * pieces every heatmap variant shares: the color scale derived from a single
 * base color, and the ECharts `visualMap` configuration for the two legend
 * styles — a discrete "row" legend and a continuous "gradient" bar.
 */

/** Base cell color per color scheme (Figma "Data vis / Primary Blue"). */
export const heatmapBaseColor = {
    light: BLUIColors.blue[500],
    dark: dataVisLightPalette.primaryBlue,
} as const;

/** Legend presentation for a heatmap. */
export type HeatmapLegendStyle = 'row' | 'gradient';

/** Lowest opacity used at the light end of the continuous gradient scale. */
export const HEATMAP_GRADIENT_MIN_ALPHA = 0.25;

/** Convert a `#RRGGBB` (or `#RGB`) hex string to an rgb triple. */
const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
    const normalized = hex.replace('#', '');
    const value =
        normalized.length === 3
            ? normalized
                  .split('')
                  .map((char) => char + char)
                  .join('')
            : normalized;
    const int = parseInt(value, 16);
    return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 };
};

/** Return whether a color is a supported three- or six-digit hex value. */
export const isHexColor = (color: string): boolean => /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(color.trim());

/** Return an `rgba()` string for the given hex color at the provided alpha. */
export const withAlpha = (hex: string, alpha: number): string => {
    const { r, g, b } = hexToRgb(hex);
    const clamped = Math.min(1, Math.max(0, alpha));
    return `rgba(${r}, ${g}, ${b}, ${clamped})`;
};

/** Normalize invalid bucket counts to the documented four-bucket default. */
export const normalizeHeatmapBucketCount = (count: number): number =>
    Number.isFinite(count) && count >= 1 ? Math.floor(count) : 4;

/**
 * Ordered bucket colors (lightest → darkest) for a discrete color scale.
 * Each bucket is the base color at an evenly-spaced opacity, matching the Figma
 * spec where the four legend swatches are the base blue at 25/50/75/100%.
 */
export const getHeatmapBucketColors = (baseColor: string, count: number): string[] => {
    const safeCount = normalizeHeatmapBucketCount(count);
    return Array.from({ length: safeCount }, (_, index) => withAlpha(baseColor, (index + 1) / safeCount));
};

/** Gradient color stops (lightest → darkest) for a continuous color scale. */
export const getHeatmapGradientColors = (baseColor: string, stops = 5): string[] => {
    const safeStops = Math.max(2, Math.floor(stops));
    return Array.from({ length: safeStops }, (_, index) => {
        const t = index / (safeStops - 1);
        return withAlpha(baseColor, HEATMAP_GRADIENT_MIN_ALPHA + (1 - HEATMAP_GRADIENT_MIN_ALPHA) * t);
    });
};

/** Options controlling how a numeric heatmap value is rendered as text. */
export type HeatmapValueFormatOptions = {
    /** Unit appended to (or prefixed before) the value, e.g. `kW`. */
    unit?: string;
    /** When true, the unit is placed before the value (`kW 1,820`). */
    unitPrefix?: boolean;
    /** Custom number formatter. Defaults to `toLocaleString('en-US')`. */
    formatter?: (value: number) => string;
};

const defaultNumberFormat = (value: number): string =>
    Number.isFinite(value) ? value.toLocaleString('en-US') : String(value);

/** Format a numeric value with an optional prefixed/suffixed unit. */
export const formatHeatmapValue = (
    value: number,
    { unit = '', unitPrefix = false, formatter }: HeatmapValueFormatOptions = {}
): string => {
    const formatted = (formatter ?? defaultNumberFormat)(value);
    if (!unit) return formatted;
    return unitPrefix ? `${unit} ${formatted}` : `${formatted} ${unit}`;
};

/**
 * Compute the interior boundaries used to split a value range into buckets.
 * Explicit thresholds are used only when they describe every interior bucket;
 * otherwise the range is divided evenly so every bucket has valid endpoints.
 */
const resolveBoundaries = (min: number, max: number, count: number, thresholds?: number[]): number[] => {
    if (thresholds && thresholds.length === count - 1 && thresholds.every(Number.isFinite)) {
        return [...thresholds].sort((a, b) => a - b);
    }
    const step = (max - min) / count;
    return Array.from({ length: count - 1 }, (_, index) => min + step * (index + 1));
};

/** Configuration for {@link getHeatmapColorForValue}. */
export type HeatmapColorConfig = {
    /** Which color scale the value is mapped through. */
    legendStyle: HeatmapLegendStyle;
    /** Lower bound of the color scale. */
    min: number;
    /** Upper bound of the color scale. */
    max: number;
    /** Base color the scale is derived from. */
    baseColor: string;
    /** Number of discrete buckets for the `row` scale. */
    bucketCount: number;
    /** Explicit interior bucket boundaries (length `bucketCount - 1`). */
    thresholds?: number[];
};

/**
 * Resolve the exact color a value maps to — the same color the cell is painted.
 * Mirrors the `visualMap`: a discrete bucket color for the `row` scale, or the
 * interpolated opacity for the continuous `gradient` scale.
 */
export const getHeatmapColorForValue = (value: number, config: HeatmapColorConfig): string => {
    const { legendStyle, min, max, baseColor, bucketCount, thresholds } = config;

    if (legendStyle === 'gradient') {
        const span = max - min;
        const t = span <= 0 ? 1 : Math.min(1, Math.max(0, (value - min) / span));
        return withAlpha(baseColor, HEATMAP_GRADIENT_MIN_ALPHA + (1 - HEATMAP_GRADIENT_MIN_ALPHA) * t);
    }

    const safeCount = normalizeHeatmapBucketCount(bucketCount);
    const bounds = [min, ...resolveBoundaries(min, max, safeCount, thresholds), max];
    const colors = getHeatmapBucketColors(baseColor, safeCount);
    let index = safeCount - 1;
    for (let i = 1; i < safeCount; i += 1) {
        if (value < bounds[i]) {
            index = i - 1;
            break;
        }
    }
    return colors[index];
};

/** Configuration for {@link buildHeatmapVisualMap}. */
export type HeatmapVisualMapConfig = {
    /** Which legend to render. */
    legendStyle: HeatmapLegendStyle;
    /** Lower bound of the color scale. */
    min: number;
    /** Upper bound of the color scale. */
    max: number;
    /** Base color the scale is derived from. */
    baseColor: string;
    /** Number of discrete buckets for the `row` legend. */
    bucketCount: number;
    /** Explicit interior bucket boundaries (length `bucketCount - 1`). */
    thresholds?: number[];
    /** Custom text for each `row` legend bucket, ordered highest → lowest. */
    legendLabels?: string[];
    /** Text color for legend labels. */
    textColor: string;
    /** Font family for legend labels. */
    fontFamily: string;
    /** How legend values are formatted (unit, prefix, custom formatter). */
    valueFormat?: HeatmapValueFormatOptions;
    /** Gradient bar thickness in px (clamped 8–24, multiple of 4). */
    gradientBarWidth?: number;
    /** Gradient bar length in px. */
    gradientBarHeight?: number;
    /** Which side the gradient bar is anchored to. */
    gradientPosition?: 'left' | 'right';
    /** Left offset (px) for the `row` legend, to align it with the y-axis labels. */
    legendLeft?: number;
    /** Top offset (px) for the `row` legend. */
    legendTop?: number;
    /** Series the visualMap applies to. Defaults to `0`. */
    seriesIndex?: number;
    /** Data dimension the visualMap reads. Defaults to `2` (the value). */
    dimension?: number;
};

/** Clamp the gradient bar width to the Figma-allowed 8–24px range (multiple of 4). */
export const clampGradientBarWidth = (width: number): number => {
    const rounded = Math.round(width / 4) * 4;
    return Math.min(24, Math.max(8, rounded));
};

/** Build a boundary label such as `>1200kW`, `800-1200kW`, or `<400kW`. */
const buildBucketLabel = (
    index: number,
    count: number,
    bounds: number[],
    format: HeatmapValueFormatOptions
): string => {
    const unit = format.unit ?? '';
    const num = (value: number): string => {
        if (format.formatter) return format.formatter(value);
        return String(Math.round(value));
    };
    const lower = num(bounds[index]);
    const upper = num(bounds[index + 1]);
    if (index === 0) return format.unitPrefix ? `<${unit}${upper}` : `<${upper}${unit}`;
    if (index === count - 1) return format.unitPrefix ? `>${unit}${lower}` : `>${lower}${unit}`;
    return format.unitPrefix ? `${unit}${lower}-${upper}` : `${lower}-${upper}${unit}`;
};

/**
 * Build the ECharts `visualMap` option for a heatmap.
 *
 * Returns a `piecewise` visualMap (circular swatches in a horizontal row) for
 * the `row` legend style, or a `continuous` visualMap (vertical gradient bar)
 * for the `gradient` style. Both map the same underlying color scale, so a chart
 * can switch between them without changing its data.
 */
export const buildHeatmapVisualMap = (config: HeatmapVisualMapConfig): VisualMapComponentOption => {
    const {
        legendStyle,
        min,
        max,
        baseColor,
        bucketCount,
        thresholds,
        legendLabels,
        textColor,
        fontFamily,
        valueFormat = {},
        gradientBarWidth = 8,
        gradientBarHeight = 220,
        gradientPosition = 'right',
        legendLeft = 0,
        legendTop = 0,
        seriesIndex = 0,
        dimension = 2,
    } = config;

    const textStyle = { color: textColor, fontFamily, fontSize: 14 };

    if (legendStyle === 'gradient') {
        return {
            type: 'continuous',
            show: true,
            seriesIndex,
            dimension,
            min,
            max,
            calculable: false,
            hoverLink: false,
            orient: 'vertical',
            [gradientPosition]: 0,
            top: 'middle',
            itemWidth: clampGradientBarWidth(gradientBarWidth),
            itemHeight: gradientBarHeight,
            inRange: { color: getHeatmapGradientColors(baseColor) },
            text: [formatHeatmapValue(max, valueFormat), formatHeatmapValue(min, valueFormat)],
            textGap: 8,
            textStyle,
        } as VisualMapComponentOption;
    }

    const safeCount = normalizeHeatmapBucketCount(bucketCount);
    const interior = resolveBoundaries(min, max, safeCount, thresholds);
    const bounds = [min, ...interior, max];
    const colors = getHeatmapBucketColors(baseColor, safeCount);

    // Pieces are built low → high; `inverse: true` renders them high → low so the
    // darkest (highest) bucket appears first in the row, matching the Figma legend.
    const pieces = colors.map((color, index) => {
        const label = legendLabels ? undefined : buildBucketLabel(index, safeCount, bounds, valueFormat);
        const piece: Record<string, unknown> = { color };
        if (index === 0) {
            piece.lt = bounds[1];
        } else if (index === safeCount - 1) {
            piece.gte = bounds[safeCount - 1];
        } else {
            piece.gte = bounds[index];
            piece.lt = bounds[index + 1];
        }
        if (label !== undefined) piece.label = label;
        return piece;
    });

    if (legendLabels) {
        // `legendLabels` are ordered highest → lowest; map them onto the
        // low → high `pieces` array so the darkest bucket gets the first label.
        legendLabels.forEach((label, index) => {
            const target = pieces[safeCount - 1 - index];
            if (target) target.label = label;
        });
    }

    return {
        type: 'piecewise',
        show: true,
        seriesIndex,
        dimension,
        inverse: true,
        orient: 'horizontal',
        left: legendLeft,
        top: legendTop,
        itemSymbol: 'circle',
        itemWidth: 12,
        itemHeight: 12,
        itemGap: 20,
        padding: 0,
        pieces,
        textStyle: { ...textStyle, fontSize: 16 },
    } as VisualMapComponentOption;
};
