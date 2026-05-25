import React from "react";
import { ExampleShowcase } from "../../../shared";
import { BarChart } from "@blui-community/bl-charts-components";
import { data } from "../../data/data";

export const StackedBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      bars={[
        {
          dataKey: "Battery",
          stroke: "#0088f2",
          stackId: "a",
          fill: "#0088f2",
        },
        {
          dataKey: "EV Charger",
          stroke: "#f0cb2f",
          stackId: "a",
          fill: "#f0cb2f",
        },
      ]}
      size="medium"
      xAxisKey="name"
      yAxisUnit="W"
    />
  </ExampleShowcase>
);
