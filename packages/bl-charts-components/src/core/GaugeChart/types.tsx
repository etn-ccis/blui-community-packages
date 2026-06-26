export type GaugeChartProps = {
    /** The current value to display on the gauge */
    value: number;
    /** Subtitle text displayed at the bottom center of the arc */
    subtitle?: React.ReactNode;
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
    /** Font size for the value (default: '34px', or '64px' when isThreshold is true) */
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
    /** Label text to display above the value */
    label?: string;
    /** Background color of the label tag */
    labelBackgroundColor?: string;
    /** Font color of the label tag */
    labelFontColor?: string;
    /** Tooltip content shown when hovering the info icon */
    tooltipText?: React.ReactNode;
    /** Enable threshold-based coloring (green >80%, yellow 61-80%, red <=60%) */
    isThreshold?: boolean;
    /** Display mode for threshold gauges: 'scale' shows threshold value labels around the arc, 'info' shows an info icon with tooltip and subtitle (default: 'scale') */
    thresholdLabelVariant?: 'scale' | 'info';
    /** Upper bound of the first threshold zone (default: 60) */
    thresholdWarningValue?: number;
    /** Upper bound of the second threshold zone (default: 80) */
    thresholdHealthyValue?: number;
    /** Color for values above 80% threshold (default: Colors.green[700]) */
    thresholdGreenColor?: string;
    /** Color for values between 61-80% threshold (default: Colors.yellow[500] '#F0CB2F') */
    thresholdYellowColor?: string;
    /** Color for values at or below 60% threshold (default: Colors.red[500]) */
    thresholdRedColor?: string;
};

export type GaugeThreshold = {
    /** The minimum value for this threshold zone */
    from: number;
    /** The maximum value for this threshold zone */
    to: number;
    /** The color for this threshold zone */
    color: string;
};
