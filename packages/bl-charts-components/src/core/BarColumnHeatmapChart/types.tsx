import type { HeatmapLegendStyle } from '../shared/heatmap';
import type { BarColumnHeatmapChartClasses } from './BarColumnHeatmapChartClasses';
import { EmptyStateProps } from '@brightlayer-ui/react-components';

/**
 * A single cell in the bar column heatmap.
 * @example
 * { x: 'Mon', y: '4 AM', value: 1820 }
 */
export type BarColumnHeatmapDataPoint = {
    /** Column category (x-axis). Must match an entry in `xAxisLabels`. */
    x: string | number;
    /** Row category (y-axis). Must match an entry in `yAxisLabels`. */
    y: string | number;
    /** Numeric value that determines the cell's color. */
    value: number;
};

/** Context passed to the `tooltipFormatter` render/format callback. */
export type BarColumnHeatmapTooltipContext = {
    /** The x-axis category label for the hovered cell. */
    xLabel: string;
    /** The y-axis category label for the hovered cell. */
    yLabel: string;
    /** The raw numeric value of the hovered cell. */
    value: number;
    /** The value formatted with the configured unit. */
    formattedValue: string;
    /** The color the hovered cell is painted (bucket or gradient color). */
    color: string;
};

/**
 * Props for {@link BarColumnHeatmapChart}.
 *
 * The color scale and legend logic are shared with the upcoming Calendar
 * Heatmap; props that map onto that shared logic (colors, legend, value
 * formatting) are named generically so the two charts stay consistent.
 */
type BarColumnHeatmapChartBaseProps = {
    /** Cells to render. Each references an `x`/`y` category and a `value`. */
    data: BarColumnHeatmapDataPoint[];
    /**
     * Ordered x-axis category labels (left → right). These are the unique cell
     * identities referenced by `data.x` and the default tooltip title.
     * When omitted, the unique `x` values from `data` are used in first-seen order.
     */
    xAxisLabels?: Array<string | number>;
    /**
     * Ordered y-axis category labels (top → bottom). These are the unique cell
     * identities referenced by `data.y`.
     * When omitted, the unique `y` values from `data` are used in first-seen order.
     */
    yAxisLabels?: Array<string | number>;
    /**
     * Full x-axis labels shown only in the tooltip title (e.g. `Tuesday` when the
     * axis shows `T`). Defaults to `xAxisLabels`.
     */
    xAxisTooltipLabels?: Array<string | number>;
    /**
     * Shorten x-axis label text without changing the underlying category identity
     * (e.g. render `Tuesday` as `T`). Receives the label and its index.
     */
    xAxisLabelFormatter?: (label: string, index: number) => string;
    /**
     * Custom y-axis label text. When omitted, a label containing a space is split
     * so the leading token is emphasized (e.g. `12` bold, `AM` light).
     */
    yAxisLabelFormatter?: (label: string, index: number) => string;
    /** Legend presentation. Default: `'row'`. */
    legendStyle?: HeatmapLegendStyle;
    /** Number of discrete buckets for the `row` legend. Default: `4`. */
    bucketCount?: number;
    /**
     * Explicit interior bucket boundaries for the `row` legend
     * (length `bucketCount - 1`). When omitted the value range is split evenly.
     */
    thresholds?: number[];
    /** Custom text for each `row` legend bucket, ordered highest → lowest. */
    legendLabels?: string[];
    /** Base cell color. Defaults to the theme's data-visualization blue. */
    color?: string;
    /** Cell corner radius in px. Default: `1`. */
    cornerRadius?: number;
    /** Cell height in px. Default: `8.75` (Figma cell specification). */
    cellHeight?: number;
    /** Horizontal gap between day columns in px. Default: `24`. */
    columnGap?: number;
    /** Minimum vertical gap between cells within a column in px. Default: `12`. */
    cellGap?: number;
    /** Fixed lower/upper bounds for the color scale. Defaults to the data range. */
    valueRange?: [number, number];
    /** Unit appended to values (tooltip, legend, gradient bar), e.g. `kW`. */
    unit?: string;
    /** When true, the unit is placed before the value. Default: `false`. */
    unitPrefix?: boolean;
    /** Gradient bar thickness in px (clamped 8–24, multiple of 4). Default: `8`. */
    gradientBarWidth?: number;
    /** Which side the gradient bar is anchored to. Default: `'right'`. */
    gradientPosition?: 'left' | 'right';
    /**
     * Gap between the heatmap plot and active gradient legend in px. Values below
     * zero resolve to `0`; larger values intentionally allow the legend to extend
     * beyond the chart container. Reducing the gap widens endpoint labels. Default: `40`.
     */
    gradientGap?: number;
    /**
     * Replace the default tooltip body. Return an HTML string (ECharts renders
     * tooltip content as HTML).
     */
    tooltipFormatter?: (context: BarColumnHeatmapTooltipContext) => string;
    /** Custom formatter for numeric values. Defaults to `toLocaleString`. */
    valueFormatter?: (value: number) => string;
    /** Chart height in px. When omitted, grows with the number of y-axis rows. */
    height?: number;
    /** Chart width. Defaults to `100%` of the container. */
    width?: number | string;
    /** Content rendered in place of the chart when `data` is empty. */
    emptyStateContent?: React.ReactNode;
    /** Accessible label for the chart. Default: `'Bar column heatmap'`. */
    ariaLabel?: string;
    /** Override or extend the styles applied to inner elements. */
    classes?: Partial<BarColumnHeatmapChartClasses>;
    // Empty state message to display when there is no data
    emptyStateProps?: EmptyStateProps;
};

/**
 * Props for the chart tooltip. A descriptor is required whenever the tooltip
 * can be shown, but is unnecessary when tooltip rendering is explicitly disabled.
 */
export type BarColumnHeatmapChartProps = BarColumnHeatmapChartBaseProps &
    (
        | {
              /** Show a tooltip on hover. Default: `true`. */
              tooltip?: true;
              /** Label shown next to the value in the tooltip. */
              tooltipValueLabel: string;
          }
        | {
              /** Disable the hover tooltip. */
              tooltip: false;
              /** Optional because the tooltip is disabled. */
              tooltipValueLabel?: string;
          }
    );
