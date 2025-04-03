type CommonLineChartProps = {
    data: Array<Record<string, any>>; // Dataset for the chart
    xAxisKey: string; // Key for x-axis values
    yAxisUnit?: string; // Unit for y-axis
    dots?: boolean; // Whether to display dots
    xRefLabelText?: string; // Label for x-axis reference line
    yRefLabelText?: string; // Label for y-axis reference line
    xRefLineStyle?: 'text' | 'chip'; // Style for x-axis reference line
    yRefLineStyle?: 'text' | 'chip'; // Style for y-axis reference line
    yRefLineValue?: number; // Y-axis reference line value
    underlays?: 'horizontal' | 'vertical'; // Type of underlay
    size?: 'small' | 'medium' | 'large'; // Size of the chart
    underlayLine?: boolean; // Whether to display underlay reference lines
    thresholdOne?: number; // First threshold value for horizontal underlays
    thresholdTwo?: number; // Second threshold value for horizontal underlays
    startOfRange?: string | number; // Start value for vertical underlays
    endOfRange?: string | number; // End value for vertical underlays
    underlayTextOne?: string; // Label for first underlay boundary
    underlayTextTwo?: string; // Label for second underlay boundary
    useMinMaxDomain?: boolean; // Whether to use min/max domain for y-axis
    yAxisKey?: string; // Optional for standard charts, required for predictive charts
    legendType?: 'standard' | 'interactive' | 'none'; // Legend type
};
// Line type for standard charts
type StandardLine = {
    dataKey: string;
    stroke?: string;
    dot?: boolean;
};
// Line type for predictive charts
type PredictiveLine = {
    dataKey: string; // Key for the line data
    dataKey1: string; // Key for measured data
    dataKey2: string; // Key for forecasted data
    dataLabel1: string; // Label for measured data
    dataLabel2: string; // Label for forecasted data
    stroke: string;
};
// Specific properties for `standard` type
type StandardLineChartProps = CommonLineChartProps & {
    type: 'standard'; // Make `type` mandatory
    lines: Array<StandardLine>;
    tooltipType?: 'single' | 'multi' | 'none'; // Tooltip type for standard charts
    xRefLineValue?: string; // X-axis reference line value for standard charts
};

// Specific properties for `predictive` type
type PredictiveLineChartProps = CommonLineChartProps & {
    type: 'predictive'; // Make `type` mandatory
    lines: Array<PredictiveLine>;
    tooltipType?: 'single' | 'none'; // Tooltip type for predictive charts
    xRefLineValue?: number; // X-axis reference line value for predictive charts
    yAxisKey: string; // Required for predictive charts
};

// Union of both types
export type LineChartProps = StandardLineChartProps | PredictiveLineChartProps;

export type XChannelValueLabelProps = {
    x: number;
    y: number;
    payload: any;
    channelFont: number;
};

export type YChannelValueLabelProps = {
    y: number;
    payload: any;
    yAxisUnit: string;
    channelFont: number;
};

export type CustomRefLabelProps = {
    refLineStyle: string;
    pos?: string;
    viewBox?: any;
    yRefLabelText?: string;
    xRefLabelText?: string;
    width?: string;
    isOutside?: boolean;
    size?: string;
};

export type MultiPointTooltipWithHeadingProps = {
    active: boolean;
    payload: any[];
    xAxisKey: string;
    yAxisUnit: string;
};

export type CheckboxLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
    disable: boolean[];
    setDisable: React.Dispatch<React.SetStateAction<boolean[]>>;
    checked?: boolean[];
    setChecked?: React.Dispatch<React.SetStateAction<boolean[]>>;
    handleLegendChange?: (index: number) => void;
};

export type CustomLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
};

export type FindMinAndMaxYAxisValuesProps = {
    array: any[];
    lines: Array<{ dataKey: string }>;
};

export type UnderLayValuesProps = {
    data: any[];
};

export type MultiPointTooltipWithHeadingEpochProps = {
    active: boolean;
    payload: any[];
    xAxisKey: string;
    yAxisUnit: string;
};

export type SinglePointTooltipWithHeadingProps = {
    active: boolean;
    payload: any[];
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
