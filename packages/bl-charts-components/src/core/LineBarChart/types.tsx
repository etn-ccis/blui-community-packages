import { BarChartProps } from '../BarChart/types';
import { LineChartProps } from '../LineChart/types';

/**
 * Configuration for a bar series in the LineBarChart
 */
export type LineBarChartBar = {
    dataKey: string;
    stackId?: string;
    stroke?: string;
    fill?: string;
    /** Which Y axis this bar series should use (e.g., 'left', 'right', 'right2', 'right3', etc.) */
    yAxisId?: string;
    /** Unit label for this specific bar (overrides axis unit in tooltip) */
    unit?: string;
};

/**
 * Configuration for a line series in the LineBarChart
 */
export type LineBarChartLine = {
    dataKey: string;
    stroke?: string;
    dataLabel?: string;
    dot?: boolean;
    /** Which Y axis this line series should use (e.g., 'left', 'right', 'right2', 'right3', etc.) */
    yAxisId?: string;
    /** Unit label for this specific line (overrides axis unit in tooltip) */
    unit?: string;
};

/**
 * Threshold zone for bar chart areas
 */
export type LineBarChartThresholdZone = {
    /** Starting value of the zone */
    min: number;
    /** Ending value of the zone */
    max: number;
    /** Background color for this zone */
    color: string;
    /** Icon element to display for this zone */
    icon?: React.ReactNode;
};

/**
 * Props for the LineBarChart component which combines bars and lines
 */
export type LineBarChartProps = {
    /** Array of bar series configurations */
    bars: LineBarChartBar[];
    /** Array of line series configurations */
    lines: LineBarChartLine[];
    /** The key to use for x-axis data */
    xAxisKey?: string;
    /** The data for the chart */
    data: any[];
    /** Unit for y-axis values */
    yAxisUnit?: string;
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
    /** Whether to show negative axis line */
    negative?: boolean;
    /** Orientation of the chart */
    orientation?: 'vertical' | 'horizontal';
    /** Threshold value - bars exceeding this will use thresholdColor */
    threshold?: number;
    /** Color to apply to bars exceeding threshold */
    thresholdColor?: string;
    /** Array of threshold zones with colors and icons */
    thresholdZones?: LineBarChartThresholdZone[];
    /** Gap between bars in grouped bar chart */
    barGap?: number;
    /** Whether to show a secondary Y axis on the right side */
    showRightYAxis?: boolean;
    /** Unit for the right Y axis values */
    yAxisRightUnit?: string;
};
