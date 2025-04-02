export type LineChartProps = {
    lines: Array<{
        dataKey1: string;
        dataKey2: string;
        dataLabel1: string;
        dataLabel2: string;
        stroke: string;
    }>;
    xAxisKey: string;
    data: any[];
    yAxisUnit?: string;
    legendType?: 'none' | 'standard' | 'interactive';
    tooltipType?: 'single' | 'multi' | 'none';
    dots?: boolean;
    legend?: boolean;
    interactiveLegend?: boolean;
    useMinMaxDomain?: boolean;
    size?: 'small' | 'medium' | 'large';
    yAxisKey?: string;
    underlays?: 'horizontal' | 'vertical';
    underlayLine?: boolean;
    xRefLineValue?: string | number;
    xRefLabelText?: string;
    yRefLineValue?: number;
    yRefLabelText?: string;
    yRefLineStyle?: 'text' | 'chip';
    xRefLineStyle?: 'text' | 'chip';
    thresholdOne?: number;
    thresholdTwo?: number;
    startOfRange?: string | number;
    endOfRange?: string | number;
    underlayTextOne?: string;
    underlayTextTwo?: string;
};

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
