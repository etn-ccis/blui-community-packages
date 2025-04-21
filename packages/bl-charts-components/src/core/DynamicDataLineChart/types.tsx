import { TooltipProps } from "recharts";
import { CommonLineChartProps } from "../LineChart";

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
