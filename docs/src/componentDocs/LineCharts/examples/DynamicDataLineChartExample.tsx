import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/generatedData";
import { DynamicDataLineChart } from "../../../../../packages/bl-charts-components/src/core";

export const DynamicDataLineChartExample = (): JSX.Element => (
  <ExampleShowcase>
    <DynamicDataLineChart
      tooltip
      data={data}
      lines={[{ dataKey: "avg", stroke: "#0088f2" }]}
      xAxisKey="timestamp"
      graphWidth={900}
      graphHeight={500}
      dots={false}
      tooltipType="multi"
    />
  </ExampleShowcase>
);
