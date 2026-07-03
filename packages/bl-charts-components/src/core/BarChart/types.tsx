import { SxProps, Theme } from '@mui/material';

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
};

export type YChannelValueLabelProps = {
    y: number;
    payload: any;
    yAxisUnit?: string;
    yAxisUnitPrefix?: string;
    yAxisUnitSuffix?: string;
    yAxisValueFormatter?: (value: number) => string;
    channelFont: number;
};

export type XChannelValueLabelProps = {
    x: number;
    y: number;
    payload: any;
    xAxisValueFormatter?: (value: string | number) => string;
    channelFont: number;
};

export type HorizontalXValueLabelProps = {
    x: number;
    y: number;
    payload: any;
    yAxisUnit?: string;
    yAxisUnitPrefix?: string;
    yAxisUnitSuffix?: string;
    yAxisValueFormatter?: (value: number) => string;
    channelFont: number;
};

export type HorizontalYCategoryLabelProps = {
    x: number;
    y: number;
    payload: any;
    channelFont: number;
};

export type CheckboxLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string; label?: string }>;
    disable: string[];
    setDisable: React.Dispatch<React.SetStateAction<string[]>>;
    checked?: boolean[];
    setChecked?: React.Dispatch<React.SetStateAction<boolean[]>>;
    handleLegendChange?: (index: number) => void;
};

export type CircleLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string; label?: string }>;
};

export type ThresholdZone = {
    /** Starting value of the zone */
    min: number;
    /** Ending value of the zone */
    max: number;
    /** Background color for this zone */
    color: string;
    /** Icon element to display for this zone */
    icon?: React.ReactNode;
    /** Fill opacity for the zone background (0-1). Default: 0.15 */
    fillOpacity?: number;
    /** Stroke color for the zone border */
    stroke?: string;
    /** Stroke width for the zone border */
    strokeWidth?: number;
    /** Custom label text for the zone */
    label?: string;
    /** Label position ('top' | 'bottom' | 'left' | 'right' | 'center'). Default: 'top' */
    labelPosition?: 'top' | 'bottom' | 'left' | 'right' | 'center';
};

/**
 * Configuration for a reference line in the chart
 */
export type ReferenceLineConfig = {
    /** The axis this reference line applies to ('x' or 'y') */
    axis: 'x' | 'y';
    /** The value where the reference line should be placed */
    value: string | number;
    /** Custom label text for the reference line */
    label?: string;
    /** Style of the label ('text' or 'chip') */
    labelStyle?: 'text' | 'chip';
    /** Color of the reference line stroke */
    stroke?: string;
    /** Width of the reference line stroke */
    strokeWidth?: number;
    /** Stroke dash array (e.g., '3 3' for dashed line) */
    strokeDasharray?: string;
};

export type BarChartProps = {
    bars: Array<{ dataKey: string; stackId?: string; stroke?: string; fill?: string; label?: string }>;
    xAxisKey?: string;
    data: any[];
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
    tooltip?: boolean;
    legend?: boolean;
    legendType?: 'checkbox' | 'circle';
    size?: 'small' | 'medium' | 'large';
    xRefLineValue?: string;
    yRefLineValue?: number;
    yRefLabelText?: string;
    xRefLabelText?: string;
    yRefLineStyle?: 'text' | 'chip';
    xRefLineStyle?: 'text' | 'chip';
    orientation?: 'vertical' | 'horizontal';
    /** Threshold value - bars exceeding this value will use the thresholdColor */
    threshold?: number;
    /** Color to apply to bars that exceed the threshold value */
    thresholdColor?: string;
    /** Array of threshold zones with color-coded backgrounds */
    thresholdZones?: ThresholdZone[];
    /** Gap between bars in a paired/grouped bar chart (default: 4) */
    barGap?: number;
    /** Width of each bar in pixels (8-40, should be a multiple of 4). Default: 24 */
    barWidth?: number;
    /** Show a vertical dashed cursor line when hovering over the chart (default: false) */
    showCursor?: boolean;
    /** Array of reference line configurations for multiple reference lines */
    referenceLines?: ReferenceLineConfig[];
    /** MUI sx prop for custom styling of the root element */
    sx?: SxProps<Theme>;
    /** CSS class name for the root element */
    className?: string;
    /** Inline styles for the root element */
    style?: React.CSSProperties;
    /** Accessible label for screen readers (used with role="img") */
    ariaLabel?: string;
    /** Content to display when data array is empty. If not provided, returns null. */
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
