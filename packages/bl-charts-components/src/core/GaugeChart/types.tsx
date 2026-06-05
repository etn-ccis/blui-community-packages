export type GaugeChartProps = {
    /** The current value to display on the gauge */
    value: number;
    /** The minimum value of the gauge (default: 0) */
    min?: number;
    /** The maximum value of the gauge (default: 100) */
    max?: number;
    /** The unit to display after the value (e.g., '%', 'kW') */
    unit?: string;
    /** The size of the gauge chart */
    size?: 'small' | 'medium' | 'large';
    /** The color of the gauge fill */
    color?: string;
    /** The color of the gauge background track */
    trackColor?: string;
    /** Whether to show the value text in the center */
    showValue?: boolean;
    /** Start angle for the gauge arc (default: 180) */
    startAngle?: number;
    /** End angle for the gauge arc (default: 0) */
    endAngle?: number;
    /** Threshold zones to color-code different value ranges */
    thresholds?: GaugeThreshold[];
};

export type GaugeThreshold = {
    /** The minimum value for this threshold zone */
    from: number;
    /** The maximum value for this threshold zone */
    to: number;
    /** The color for this threshold zone */
    color: string;
};
