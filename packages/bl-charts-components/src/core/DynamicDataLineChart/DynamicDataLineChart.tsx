import React from "react";
import { LineChart } from "../LineChart";
import { DynamicDataLineChartProps } from "./types";

export const DynamicDataLineChart: React.FC<DynamicDataLineChartProps> = (props): JSX.Element => {
    const {data, lines, xAxisKey, graphWidth =900, graphHeight=500, dots = true, legend=true, tooltip=true, tooltipType= 'multi'} = props;
    return (
        <LineChart
            type="dynamic"
            data={data}
            lines={lines}
            xAxisKey={xAxisKey}
            graphWidth={graphWidth}
            graphHeight={graphHeight}
            dots={dots}
            tooltipType={tooltipType}
            tooltip={tooltip}
            legend={legend}
        />
    );
};
