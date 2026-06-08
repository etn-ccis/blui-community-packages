export type PieChartData = {
    name: string;
    value: number;
    color?: string;
    unit?: string;
};

export type PieChartProps = {
    data: PieChartData[];
    size?: 'small' | 'medium' | 'large';
    legend?: 'off' | 'left' | 'right';
    donut?: boolean;
    showLegendValues?: 'off' | 'horizontal' | 'vertical';
    tooltip?: boolean;
};

export type HighlightPieChartSegmentProps = {
    cx: number;
    cy: number;
    innerRadius: number;
    outerRadius: number;
    startAngle: number;
    endAngle: number;
    color: string;
};

export type SinglePointTooltipNoHeadingProps = {
    active?: boolean;
    payload?: any[];
};
