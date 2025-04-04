import { TooltipProps } from 'recharts';
import { Payload } from 'recharts/types/component/DefaultLegendContent';

export type LineConfig = {
    dataKey: string;
    stroke: string;
    strokeDasharray?: string;
};

export type DynamicDataLineChartProps = {
    label?: string;
    lines: LineConfig[];
    xAxisKey: string;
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

export type CustomLegendProps = {
    payload: Payload[];
};

export type TooltipDataGranularityProps = TooltipProps<number, string> & {
    xAxisKey: string;
    lines: LineConfig[];
    granularity: string;
};
