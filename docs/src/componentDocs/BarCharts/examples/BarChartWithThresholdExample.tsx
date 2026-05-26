import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";

export const BarChartWithThresholdExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      xAxisKey="name"
      yAxisUnit="W"
      size="large"
      bars={[{ dataKey: "Battery" }]}
      threshold={3000}
      thresholdColor="#F44336"
      tooltip
      legend
    />
  </ExampleShowcase>
);
