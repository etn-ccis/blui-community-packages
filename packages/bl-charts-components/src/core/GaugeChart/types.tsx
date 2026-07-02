import { BoxProps } from '@mui/material/Box';
import { GaugeChartClasses } from './GaugeChartClasses';

export type GaugeChartProps = Omit<BoxProps, 'color' | 'width' | 'height'> & {
    /** The current value to display on the gauge */
    value: number;
    /** Custom content rendered above the value (e.g., a status tag, icon, or text) */
    aboveValue?: React.ReactNode;
    /** Custom content rendered below the value (e.g., a subtitle, icon, or text) */
    belowValue?: React.ReactNode;
    /** The minimum value of the gauge (default: 0) */
    min?: number;
    /** The maximum value of the gauge (default: 100) */
    max?: number;
    /** The unit to display after the value (e.g., '%', 'kW') */
    unit?: string;
    /** Width of the gauge chart in pixels */
    width?: number;
    /** Height of the gauge chart in pixels */
    height?: number;
    /** The color of the gauge fill */
    color?: string;
    /** The color of the gauge background track */
    trackColor?: string;
    /** Whether to show the value text in the center */
    showValue?: boolean;
    /** Font size for the value. Sized automatically from the value length and whether a `unit` is shown. */
    valueFontSize?: string;
    /** Font size for the unit */
    unitFontSize?: string;
    /** Thickness of the gauge arc in pixels (default: 18) */
    arcThickness?: number;
    /** Start angle of the arc in degrees (default: 180) */
    startAngle?: number;
    /** End angle of the arc in degrees (default: 0) */
    endAngle?: number;
    /** Vertical position of the arc center as percentage (default: '100%' for semicircle, use '50%' for full circle) */
    centerY?: string;
    /** Horizontal position of the arc center as percentage (default: '50%') */
    centerX?: string;
    /** Tooltip content shown when hovering the info icon (info variant). */
    tooltipText?: React.ReactNode;
    /**
     * Threshold zones that color the arc based on the value. Each entry colors values below its
     * `ifBelow` boundary. The final entry (omit `ifBelow`) is the catch-all for the remaining range.
     * The order you provide determines which value ranges get which colors, so the "danger" color can
     * sit at either the low or high end. When omitted, the gauge renders as a plain gauge using `color`.
     */
    thresholds?: GaugeThreshold[];
    /** Display mode for threshold gauges: 'scale' shows boundary value labels around the arc, 'info' shows an info icon with tooltip (default: 'scale') */
    thresholdLabelVariant?: 'scale' | 'info';
    /** Custom classes for default style overrides */
    classes?: GaugeChartClasses;
};

export type GaugeThreshold = {
    /** Upper boundary for this zone. The color applies to values below this number. Omit on the final (catch-all) entry. */
    ifBelow?: number;
    /** The color applied to values that fall within this zone. */
    color: string;
};
