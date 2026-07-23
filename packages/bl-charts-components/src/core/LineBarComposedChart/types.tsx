import { SxProps, Theme } from '@mui/material/styles';

/**
 * Style class keys for the LineBarComposedChart component
 */
export type LineBarComposedChartClasses = {
    /** Styles applied to the root element */
    root?: string;
    /** Styles applied to the chart container element */
    chartContainer?: string;
};

/**
 * Configuration for a bar series in the LineBarComposedChart
 */
export type LineBarComposedChartBar = {
    dataKey: string;
    stackId?: string;
    stroke?: string;
    fill?: string;
    /** Which Y axis this bar series should use (e.g., 'left', 'right', 'right2', 'right3', etc.) */
    yAxisId?: string;
    /** Unit label for this specific bar (overrides axis unit in tooltip) */
    unit?: string;
    /** Prefix to display before the unit (e.g., '$' for currency) */
    unitPrefix?: string;
    /** Suffix to display after the unit */
    unitSuffix?: string;
};

/**
 * Configuration for a line series in the LineBarComposedChart
 */
export type LineBarComposedChartLine = {
    dataKey: string;
    stroke?: string;
    dataLabel?: string;
    dot?: boolean;
    /** Which Y axis this line series should use (e.g., 'left', 'right', 'right2', 'right3', etc.) */
    yAxisId?: string;
    /** Unit label for this specific line (overrides axis unit in tooltip) */
    unit?: string;
    /** Prefix to display before the unit (e.g., '$' for currency) */
    unitPrefix?: string;
    /** Suffix to display after the unit */
    unitSuffix?: string;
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
export type LineBarComposedChartThresholdZone = {
    /** Upper boundary for this zone. The color applies to values below this number. Omit on the final (catch-all) entry. */
    ifBelow?: number;
    /** Background color for this zone */
    color: string;
    /** Icon element to display for this zone */
    icon?: React.ReactNode;
};

/**
 * Props for the LineBarComposedChart component which combines bars and lines
 */
export type LineBarComposedChartProps = {
    /** Array of bar series configurations */
    bars: LineBarComposedChartBar[];
    /** Array of line series configurations */
    lines: LineBarComposedChartLine[];
    /** The key to use for x-axis data */
    xAxisKey?: string;
    /** The data for the chart */
    data: any[];
    /** Unit for y-axis values */
    yAxisUnit?: string;
    /** Prefix to display before the left Y axis unit (e.g., '$' for currency) */
    yAxisUnitPrefix?: string;
    /** Suffix to display after the left Y axis unit */
    yAxisUnitSuffix?: string;
    /** Whether to display tooltip on hover */
    tooltip?: boolean;
    /** Whether to display legend */
    legend?: boolean;
    /** Type of legend to display */
    legendType?: 'checkbox' | 'circle';
    /** Size of the chart */
    size?: 'small' | 'medium' | 'large';
    /** Value for x-axis reference line */
    xRefLineValue?: string;
    /** Value for y-axis reference line */
    yRefLineValue?: number;
    /** Label text for y-axis reference line */
    yRefLabelText?: string;
    /** Label text for x-axis reference line */
    xRefLabelText?: string;
    /** Style for y-axis reference line label */
    yRefLineStyle?: 'text' | 'chip';
    /** Style for x-axis reference line label */
    xRefLineStyle?: 'text' | 'chip';
    /** Whether to enable threshold-based bar color switching */
    isThreshold?: boolean;
    /** Threshold value - bars exceeding this will use thresholdColor */
    threshold?: number;
    /** Color to apply to bars exceeding threshold */
    thresholdColor?: string;
    /** Array of threshold zones with colors and icons */
    thresholdZones?: LineBarComposedChartThresholdZone[];
    /** Gap between bars in grouped bar chart */
    barGap?: number;
    /** Size (width for vertical, height for horizontal) of each bar in pixels */
    barSize?: number;
    /** Whether to show a secondary Y axis on the right side */
    showRightYAxis?: boolean;
    /** The system prop that allows defining system overrides as well as additional CSS styles */
    sx?: SxProps<Theme>;
    /** Inline styles applied to the root element */
    style?: React.CSSProperties;
    /** Override or extend the styles applied to the component */
    classes?: LineBarComposedChartClasses;
};
