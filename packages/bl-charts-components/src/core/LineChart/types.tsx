import { TooltipProps } from 'recharts';

export type CommonLineChartProps = {
    // Dataset for the chart
    data: Array<Record<string, any>>;

    // Key for x-axis values
    xAxisKey: string;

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

    // Y-axis reference line value
    yRefLineValue?: number;

    // Type of underlay
    underlays?: 'horizontal' | 'vertical';

    // Size of the chart
    size?: 'small' | 'medium' | 'large';

    // Whether to display underlay reference lines
    underlayLine?: boolean;

    // First threshold value for horizontal underlays
    thresholdOne?: number;

    // Second threshold value for horizontal underlays
    thresholdTwo?: number;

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
    xRefLineValue?: string;
};

type PredictiveLineChartProps = CommonLineChartProps & {
    type: 'predictive';
    lines: PredictiveLine[];
    tooltipType?: 'single' | 'none';
    xRefLineValue?: number;
    yAxisKey: string;
};

export type LineChartProps = StandardLineChartProps | PredictiveLineChartProps | DynamicDataLineChartProps;

export type LineChartXChannelValueLabelProps = {
    x?: number;
    y?: number;
    payload?: any;
    channelFont: number;
};

export type LineChartYChannelValueLabelProps = {
    y?: number;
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
};

export type LineChartCheckboxLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
    disable: string[];
    setDisable: React.Dispatch<React.SetStateAction<string[]>>;
    checked?: boolean[];
    setChecked?: React.Dispatch<React.SetStateAction<boolean[]>>;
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
    xAxisKey: string;
    yAxisUnit: string;
};

export type SinglePointTooltipWithHeadingProps = {
    active?: boolean;
    payload?: any[];
    xAxisKey: string;
    yAxisUnit: string;
    lines: Array<{ dataKey: string }>;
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

export type DynamicDataLine = {
    dataKey: string;
    stroke?: string;
    strokeDasharray?: string;
};

export type TooltipDataGranularityProps = TooltipProps<number, string> & {
    xAxisKey: string;
    lines: DynamicDataLine[];
    granularity: string;
};

export type DynamicDataLineChartProps = CommonLineChartProps & {
    type?: 'dynamic';
    lines: DynamicDataLine[];
    tooltipType?: 'multi' | 'none';
    xRefLineValue?: number;
    yAxisKey?: string;
    data: {
        partial: Record<string, any>;
        full: Record<string, any>;
    };
    legend?: boolean;
    tooltip?: boolean;
    dots?: boolean;
    graphWidth: number;
    graphHeight: number;
};
