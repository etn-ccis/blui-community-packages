import { AxisInterval } from 'recharts/types/util/types';
import { LineChartClasses } from './LineChartClasses';
import { ChartUnderlayProps } from '../../components';

type CommonLineChartProps = {
    // Dataset for the chart
    data: Array<Record<string, any>>;

    // Key for x-axis values
    xAxisKey: string;

    // Optional for standard charts, required for predictive charts
    yAxisKey?: string;

    // Unit for y-axis
    yAxisUnit?: string;

    // Render the y-axis unit before the value (e.g., currency like `$100`) instead of after
    yAxisUnitPrefix?: boolean;

    // Whether to display dots
    dots?: boolean;

    // Size of the chart
    size?: 'small' | 'medium' | 'large';

    // Whether to use min/max domain for y-axis
    useMinMaxDomain?: boolean;

    // Explicit y-axis domain as [min, max]. Takes precedence over useMinMaxDomain when provided.
    yAxisDomain?: [number, number];

    // Number of horizontal grid lines (y-axis ticks) to render
    gridLineCount?: number;

    // Line stroke width in px. Overrides the size-derived default (large 3 / medium 2 / small 2)
    lineWidth?: number;

    // Legend type
    legendType?: 'standard' | 'interactive' | 'none';

    // Width of the chart
    chartWidth?: string | number;

    // interval for x-axis values
    xAxisInterval?: AxisInterval;

    // Custom underlay element rendered behind the chart lines
    underlay?: React.ReactElement<ChartUnderlayProps>;

    // thresholds for lines, reference lines and labels
    thresholds?: Array<{ ifAbove: number | string; color?: string }>;

    // xReferenceLines for lines, reference lines and labels
    xReferenceLines?: Array<{ value: string | number; label?: string; style?: 'text' | 'chip' }>;

    // yReferenceLines for lines, reference lines and labels
    yReferenceLines?: Array<{ value: string | number; label?: string; style?: 'text' | 'chip' }>;

    // Override or extend styles applied to the component
    classes?: LineChartClasses;
};

type StandardLine = {
    dataKey: string;
    stroke?: string;
    dataLabel?: string;
    dot?: boolean;
};

type PredictiveLine = {
    dataKey: string;
    dataKey1: string;
    dataKey2: string;
    dataLabel1: string;
    dataLabel2: string;
    stroke?: string;
};

type StandardLineChartProps = CommonLineChartProps & {
    type: 'standard';
    lines: StandardLine[];
    tooltipType?: 'single' | 'multiple' | 'none';
    lineType?: 'linear' | 'monotone' | 'step' | 'stepBefore' | 'stepAfter';
};

type PredictiveLineChartProps = CommonLineChartProps & {
    type: 'predictive';
    lines: PredictiveLine[];
    tooltipType?: 'single' | 'multiple' | 'none';
    yAxisKey: string;
    lineType?: 'linear' | 'monotone' | 'step' | 'stepBefore' | 'stepAfter';
};

export type LineChartProps = StandardLineChartProps | PredictiveLineChartProps;

export type LineChartXChannelValueLabelProps = {
    x: number;
    y: number;
    payload?: any;
    channelFont: number;
    index?: number;
    visibleTicksCount?: number;
};

export type LineChartYChannelValueLabelProps = {
    y: number;
    payload?: any;
    yAxisUnit: string;
    yAxisUnitPrefix?: boolean;
    channelFont: number;
};

export type LineChartCustomRefLabelProps = {
    refLineStyle: string;
    pos?: string;
    viewBox?: any;
    yRefLabelText?: string;
    xRefLabelText?: string;
    width?: string;
    isOutside?: boolean;
    size?: string;
    surfaceColor?: string;
};

export type LineChartMultiPointTooltipWithHeadingProps = {
    active?: boolean;
    payload?: any[];
    xAxisKey: string;
    yAxisUnit: string;
    yAxisUnitPrefix?: boolean;
    lines?: Array<{ dataKey: string; stroke?: string }>;
};

export type LineChartCheckboxLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
    disable: string[];
    setDisable: React.Dispatch<React.SetStateAction<string[]>>;
    checked?: boolean[];
    handleLegendChange?: (index: number) => void;
};

export type LineChartCustomLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
};

export type FindMinAndMaxYAxisValuesProps = {
    array: any[];
    lines: Array<StandardLine | PredictiveLine>;
    isPredictive?: boolean;
    yAxisKey?: string;
};

export type MultiPointTooltipWithHeadingEpochProps = {
    active?: boolean;
    payload?: any[];
    label?: string | number;
    xAxisKey: string;
    yAxisKey: string;
    yAxisUnit: string;
    data?: any[];
    lines?: Array<{
        dataKey: string;
        dataKey1: string;
        dataKey2: string;
        dataLabel1: string;
        dataLabel2: string;
        stroke?: string;
    }>;
    disable?: string[];
};

export type SinglePointTooltipWithHeadingProps = {
    active?: boolean;
    payload?: any[];
    xAxisKey: string;
    yAxisUnit: string;
    yAxisUnitPrefix?: boolean;
    lines: Array<{ dataKey?: string; name?: string; stroke?: string }>;
};
