export type CustomRefLabelProps = {
    refLineStyle: string;
    pos?: string;
    viewBox?: any;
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
    yAxisUnit: string;
    channelFont: number;
};

export type XChannelValueLabelProps = {
    x: number;
    y: number;
    payload: any;
    channelFont: number;
};

export type HorizontalXValueLabelProps = {
    x: number;
    y: number;
    payload: any;
    yAxisUnit?: string;
    channelFont: number;
};

export type HorizontalYCategoryLabelProps = {
    x: number;
    y: number;
    payload: any;
    channelFont: number;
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
    disable: string[];
    setDisable: React.Dispatch<React.SetStateAction<string[]>>;
    handleLegendChange?: (index: number) => void;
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
};

export type BarChartProps = {
    bars: Array<{ dataKey: string; stackId?: string; stroke?: string; fill?: string }>;
    xAxisKey?: string;
    data: any[];
    yAxisUnit?: string;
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
