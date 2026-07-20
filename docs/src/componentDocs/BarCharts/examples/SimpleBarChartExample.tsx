import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";

export const SimpleBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      xAxisKey="name"
      yAxisUnit="W"
      size="large"
      bars={[{ dataKey: "Battery" }]}
      tooltip
    />
  </ExampleShowcase>
);
