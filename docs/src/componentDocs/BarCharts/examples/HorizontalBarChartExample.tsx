import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";

export const HorizontalBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      xAxisKey="name"
      yAxisUnit="W"
      size="large"
      orientation="horizontal"
      bars={[{ dataKey: "Battery" }]}
      tooltip
    />
  </ExampleShowcase>
);
