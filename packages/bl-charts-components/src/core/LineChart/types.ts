import { AxisInterval } from 'recharts/types/util/types';

type threshold = {
    // Threshold value for the reference line
    ifAbove: number | string;

    // Color for the line stroke when the value is above the threshold
    color?: string;

    // Label for y-axis reference line
    yRefLabelText?: string;

    // Style for y-axis reference line
    yRefLineStyle?: 'text' | 'chip';

    // Label for x-axis reference line
    xRefLabelText?: string;

    // Style for x-axis reference line
    xRefLineStyle?: 'text' | 'chip';
};

type CommonLineChartProps = {
    // Dataset for the chart
    data: Array<Record<string, any>>;

    // Key for x-axis values
    xAxisKey: string;

    // interval for x-axis values
    xAxisInterval?: AxisInterval;

    // Unit for y-axis
    yAxisUnit?: string;

    // Whether to display dots
    dots?: boolean;

    // Label for x-axis reference line
    xRefLabelText?: string;

    // Label for y-axis reference line
    yRefLabelText?: string;

    // Style for x-axis reference line
    xRefLineStyle?: 'text' | 'chip';

    // Style for y-axis reference line
    yRefLineStyle?: 'text' | 'chip';

    // X-axis reference line value
    xRefLineValue?: string | number;

    // Y-axis reference line value
    yRefLineValue?: string | number;

    // Type of underlay
    underlays?: 'horizontal' | 'vertical';

    // Size of the chart
    size?: 'small' | 'medium' | 'large';

    // First threshold value for horizontal underlays
    thresholdOne?: number;

    // Second threshold value for horizontal underlays
    thresholdTwo?: number;

    // Whether to color the line stroke based on thresholdOne/thresholdTwo values
    colorByThreshold?: boolean;

    // Start value for vertical underlays
    startOfRange?: string | number;

    // End value for vertical underlays
    endOfRange?: string | number;

    // Label for first underlay boundary
    underlayTextOne?: string;

    // Label for second underlay boundary
    underlayTextTwo?: string;

    // Whether to use min/max domain for y-axis
    useMinMaxDomain?: boolean;

    // Optional for standard charts, required for predictive charts
    yAxisKey?: string;

    // Legend type
    legendType?: 'standard' | 'interactive' | 'none';

    // Icon of the threshold1
    thresholdOneIcon?: JSX.Element;

    // Icon of the threshold2
    thresholdTwoIcon?: JSX.Element;

    // Icon for the critical range
    criticalRangeIcon?: JSX.Element;

    // Width of the chart
    chartWidth?: string | number;

    thresholds?: threshold[];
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
    tooltipType?: 'single' | 'multi' | 'none';
    lineType?: 'linear' | 'monotone' | 'step' | 'stepBefore' | 'stepAfter';
};

type PredictiveLineChartProps = CommonLineChartProps & {
    type: 'predictive';
    lines: PredictiveLine[];
    tooltipType?: 'single' | 'multi' | 'none';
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
};

export type LineChartMultiPointTooltipWithHeadingProps = {
    active?: boolean;
    payload?: any[];
    xAxisKey: string;
    yAxisUnit: string;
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
};

export type UnderLayValuesProps = {
    data: Array<Record<string, any>>;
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
    lines: Array<{ dataKey: string; stroke?: string }>;
};

export type FindMinAndMaxXAxisValuesPredictionProps = {
    data: any[];
    lines: Array<{ dataKey1: string; dataKey2: string }>;
    xAxisKey: string;
};

export type UnderLayValuesForTimeDataPredictionProps = {
    data: any[];
    dataKey1: string;
    dataKey2: string;
    yAxisKey: string;
    xAxisKey: string;
};
