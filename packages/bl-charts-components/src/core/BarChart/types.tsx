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
};
