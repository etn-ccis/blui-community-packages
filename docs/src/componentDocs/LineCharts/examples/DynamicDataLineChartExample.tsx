import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/generatedData";
import { LineChart } from "@blui-community/bl-charts-components";

export const DynamicDataLineChartExample = (): JSX.Element => (
  <ExampleShowcase>
    <LineChart
      type="dynamic"
      data={data}
      lines={[{ dataKey: "avg", stroke: "#0088f2" }]}
      xAxisKey="timestamp"
      graphWidth={900}
      graphHeight={500}
      dots={false}
      tooltipType="single"
      legendType="standard"
    />
  </ExampleShowcase>
);
