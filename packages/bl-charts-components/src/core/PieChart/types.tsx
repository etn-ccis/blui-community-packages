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
    /** Controls the chart shape. `'pie'` renders a solid filled circle; `'ring'` renders a hollow donut/ring shape with a central value. */
    variant?: 'pie' | 'ring';
    showLegendValues?: 'off' | 'horizontal' | 'vertical';
    showVerticalLegendPercentage?: boolean;
    tooltip?: boolean;
    /** Hide the total value and unit shown in the center of the ring. Only applies when `variant='ring'`. */
    hideCentralValue?: boolean;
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
