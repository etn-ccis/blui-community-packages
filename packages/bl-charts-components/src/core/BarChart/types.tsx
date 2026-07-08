import { SxProps, Theme } from '@mui/material';

/**
 * Base type for bar chart data items.
 * Extend this type to get IntelliSense support for your data shape.
 * @example
 * interface MyDataItem extends BarChartDataItem {
 *   name: string;
 *   Battery: number;
 *   'EV Charger': number;
 * }
 */
export type BarChartDataItem = Record<string, string | number>;

/**
 * Configuration for a bar series.
 * @template T - The data item type for type-safe dataKey inference
 */
export type BarConfig<T extends BarChartDataItem = BarChartDataItem> = {
    /** The key to access data from the data array. Must match a key in your data items. */
    dataKey: Extract<keyof T, string>;
    /** Optional identifier for stacking bars together. Bars with the same stackId will be stacked. */
    stackId?: string;
    /** Stroke color for the bar */
    stroke?: string;
    /** Fill color for the bar */
    fill?: string;
    /** Custom label text for the legend. If not provided, dataKey is used. */
    label?: string;
};

export type CustomRefLabelProps = {
    refLineStyle: string;
    pos?: string;
    viewBox?: { x: number; y: number; width: number; height: number };
    yRefLabelText?: string;
    xRefLabelText?: string;
    width?: string;
    isOutside?: boolean;
    size?: string;
    /** Custom styles for the label text */
    labelStyle?: React.CSSProperties;
    /** Custom styles for the background rectangle (fill, fillOpacity, stroke, etc.) */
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

export type MultiPointTooltipWithHeadingProps = {
    active: boolean;
    payload: any[];
    xAxisKey: string;
    yAxisUnit: string;
    /** Threshold value to display in tooltip */
    threshold?: number;
    /** Color for the threshold indicator */
    thresholdColor?: string;
    /** Threshold zones to display in tooltip */
    thresholdZones?: ThresholdZone[];
    /** Custom formatter for tooltip values */
    tooltipFormatter?: (value: number, dataKey: string, payload: Record<string, unknown>) => string;
};

export type YChannelValueLabelProps = {
    y: number | string;
    payload: any;
    yAxisUnit?: string;
    channelFont: number;
    /** Unit prefix displayed before the value (e.g., "$" for "$100") */
    yAxisUnitPrefix?: string;
    /** Unit suffix displayed after the value (e.g., "%" for "100%") */
    yAxisUnitSuffix?: string;
    /** Custom formatter function for Y-axis values */
    yAxisValueFormatter?: (value: number) => string;
    /** Use native SVG text instead of foreignObject for PDF export compatibility */
    useSvgText?: boolean;
    /** Allow additional Recharts tick props */
    [key: string]: unknown;
};

export type XChannelValueLabelProps = {
    x: number | string;
    y: number | string;
    payload: any;
    channelFont: number;
    /** Custom formatter function for X-axis labels */
    xAxisValueFormatter?: (value: string | number) => string;
    /** Use native SVG text instead of foreignObject for PDF export compatibility */
    useSvgText?: boolean;
    /** Allow additional Recharts tick props */
    [key: string]: unknown;
};

export type HorizontalXValueLabelProps = {
    x: number | string;
    y: number | string;
    payload: any;
    yAxisUnit?: string;
    channelFont: number;
    /** Unit prefix displayed before the value (e.g., "$" for "$100") */
    yAxisUnitPrefix?: string;
    /** Unit suffix displayed after the value (e.g., "%" for "100%") */
    yAxisUnitSuffix?: string;
    /** Custom formatter function for Y-axis values */
    yAxisValueFormatter?: (value: number) => string;
    /** Use native SVG text instead of foreignObject for PDF export compatibility */
    useSvgText?: boolean;
    /** Allow additional Recharts tick props */
    [key: string]: unknown;
};

export type HorizontalYCategoryLabelProps = {
    x: number | string;
    y: number | string;
    payload: any;
    channelFont: number;
    /** Use native SVG text instead of foreignObject for PDF export compatibility */
    useSvgText?: boolean;
    /** Allow additional Recharts tick props */
    [key: string]: unknown;
};

export type CheckboxLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
    disable: string[];
    setDisable: React.Dispatch<React.SetStateAction<string[]>>;
    checked?: boolean[];
    setChecked?: React.Dispatch<React.SetStateAction<boolean[]>>;
    handleLegendChange?: (index: number) => void;
};

export type CircleLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
};

/**
 * Threshold zone configuration using the ifBelow pattern.
 * Zones color the background based on value ranges. Each entry colors values below its
 * `ifBelow` boundary. The final entry (omit `ifBelow`) is the catch-all for the remaining range.
 * The order you provide determines which value ranges get which colors.
 * @example
 * // Values 0-30 red, 30-70 yellow, 70+ green
 * thresholdZones={[
 *   { ifBelow: 30, color: 'red' },
 *   { ifBelow: 70, color: 'yellow' },
 *   { color: 'green' },  // catch-all for 70+
 * ]}
 */
export type ThresholdZone = {
    /** Upper boundary for this zone. The color applies to values below this number. Omit on the final (catch-all) entry. */
    ifBelow?: number;
    /** Background color for this zone */
    color: string;
    /** Icon element to display for this zone */
    icon?: React.ReactNode;
};

/**
 * Payload item passed to tooltip callbacks
 */
export type TooltipPayloadItem = {
    /** The data key for this bar */
    dataKey: string;
    /** The display name (label or dataKey) */
    name: string;
    /** The value for this data point */
    value: number;
    /** The fill/stroke color for this bar */
    color: string;
    /** The full data object for this point */
    payload: Record<string, unknown>;
};

/**
 * Props passed to custom tooltip content component
 */
export type TooltipContentProps = {
    /** Whether the tooltip is active/visible */
    active: boolean;
    /** Array of data items for the hovered point */
    payload: TooltipPayloadItem[];
    /** The X-axis category label (e.g., "Mon", "Tue") */
    label: string;
    /** The X-axis key used in the data */
    xAxisKey: string;
    /** The Y-axis unit */
    yAxisUnit: string;
    /** Threshold value if set */
    threshold?: number;
    /** Threshold color if set */
    thresholdColor?: string;
};

/**
 * Props for the BarChart component.
 * @template T - The data item type. Defaults to BarChartDataItem for backward compatibility.
 *              Provide your data type for IntelliSense on xAxisKey and bars.dataKey.
 * @example
 * // With type inference:
 * interface MyData {
 *   name: string;
 *   Battery: number;
 *   Solar: number;
 * }
 * const data: MyData[] = [...];
 * <BarChart<MyData>
 *   data={data}
 *   xAxisKey="name"        // autocomplete: "name" | "Battery" | "Solar"
 *   bars={[{ dataKey: "Battery" }]}  // autocomplete on dataKey
 * />
 */
export type BarChartProps<T extends BarChartDataItem = BarChartDataItem> = {
    /** Configuration for each bar series. Use dataKey to reference keys in your data. */
    bars: Array<BarConfig<T>>;
    /** The key in the data objects to use for X-axis labels (required). Must match a key in your data items. */
    xAxisKey: Extract<keyof T, string>;
    /** Array of data objects. Each object should have keys matching xAxisKey and bars[].dataKey. */
    data: T[];
    yAxisUnit?: string;
    /** Unit prefix displayed before the value (e.g., "$" for "$100") */
    yAxisUnitPrefix?: string;
    /** Unit suffix displayed after the value (e.g., "%" for "100%") */
    yAxisUnitSuffix?: string;
    /** Custom formatter function for Y-axis values */
    yAxisValueFormatter?: (value: number) => string;
    /** Domain for Y-axis [min, max]. Use 'auto', 'dataMin', 'dataMax', or number values */
    yAxisDomain?: [number | 'auto' | 'dataMin' | 'dataMax', number | 'auto' | 'dataMin' | 'dataMax'];
    /** Custom formatter function for X-axis labels (e.g., format dates, numbers, or custom text) */
    xAxisValueFormatter?: (value: string | number) => string;
    /** Number of grid lines (and Y-axis ticks) to display. Recharts may adjust this for nice intervals. */
    gridLineCount?: number;
    /** Whether to show tooltips on hover. Note: Tooltip only appears when directly hovering over a bar, not in gaps between bars. */
    tooltip?: boolean;
    /** Custom tooltip content component. Receives TooltipContentProps. */
    tooltipContent?: React.ComponentType<TooltipContentProps>;
    /** Custom formatter for tooltip values. Receives (value, dataKey, payload) and returns formatted string. */
    tooltipFormatter?: (value: number, dataKey: string, payload: Record<string, unknown>) => string;
    /** Show the chart legend. Note: Legend only appears when there are 2 or more bars. */
    legend?: boolean;
    /** Type of legend to display. Only applies when legend is shown (2+ bars). */
    legendType?: 'checkbox' | 'circle';
    size?: 'small' | 'medium' | 'large';
    /** Custom chart height in pixels. Overrides the default height based on size. */
    chartHeight?: number;
    /** Custom chart width in pixels. Overrides the default max width based on size. */
    chartWidth?: number;
    /**
     * Use native SVG text elements instead of foreignObject for axis labels.
     * Enable this when exporting charts to PDF or SVG, as foreignObject is not
     * supported by many PDF renderers (e.g., wkhtmltopdf, Puppeteer PDF mode).
     * @default false
     */
    useSvgText?: boolean;
    /**
     * @deprecated Use `referenceLines` array instead for better flexibility.
     * Value for a single X-axis reference line.
     */
    xRefLineValue?: string;
    /**
     * @deprecated Use `referenceLines` array instead for better flexibility.
     * Value for a single Y-axis reference line.
     */
    yRefLineValue?: number;
    /**
     * @deprecated Use `referenceLines` array with `label` property instead.
     * Label text for the Y-axis reference line.
     */
    yRefLabelText?: string;
    /**
     * @deprecated Use `referenceLines` array with `label` property instead.
     * Label text for the X-axis reference line.
     */
    xRefLabelText?: string;
    /**
     * @deprecated Use `referenceLines` array with `labelStyle` property instead.
     * Style of the Y reference line label.
     */
    yRefLineStyle?: 'text' | 'chip';
    /**
     * @deprecated Use `referenceLines` array with `labelStyle` property instead.
     * Style of the X reference line label.
     */
    xRefLineStyle?: 'text' | 'chip';
    negative?: boolean;
    orientation?: 'vertical' | 'horizontal';
    /** Threshold value - bars exceeding this value will use the thresholdColor */
    threshold?: number;
    /** Color to apply to bars that exceed the threshold value */
    thresholdColor?: string;
    /** Array of threshold zones with color-coded backgrounds */
    thresholdZones?: ThresholdZone[];
    /** Gap between bars in a paired/grouped bar chart (default: 4) */
    barGap?: number;
    /** Show a vertical dashed cursor line when hovering over the chart (default: false) */
    showCursor?: boolean;
    /** Array of reference line configurations for multiple reference lines (reserved for future use) */
    referenceLines?: Array<{
        /** Value for X-axis reference line */
        x?: string | number;
        /** Value for Y-axis reference line */
        y?: number;
        /** Label text for the reference line */
        label?: string;
        /** Style of the label: 'text' or 'chip' */
        labelStyle?: 'text' | 'chip';
        /** Stroke color for the line */
        stroke?: string;
        /** Stroke width */
        strokeWidth?: number;
        /** Stroke dash array (e.g., '3 3' for dashed) */
        strokeDasharray?: string;
    }>;
    /** MUI sx prop for custom styling of the root element */
    sx?: SxProps<Theme>;
    /** CSS class name for the root element */
    className?: string;
    /** Inline styles for the root element */
    style?: React.CSSProperties;
    /** Accessible label for screen readers (used with role="img") */
    ariaLabel?: string;
    /**
     * Custom content to display when data array is empty.
     * If not provided, renders a placeholder box with "No data available" text
     * that preserves the chart dimensions based on size/chartHeight/chartWidth props.
     */
    emptyStateContent?: React.ReactNode;
};

export type ThresholdBarShapeProps = {
    x: number;
    y: number;
    width: number;
    height: number;
    fill: string;
    threshold?: number;
    thresholdColor?: string;
    value: number;
    background?: { x: number; y: number; width: number; height: number };
    radius?: [number, number, number, number];
    isHorizontal?: boolean;
    /** Gap size between stacked bar segments */
    strokeWidth?: number;
};
