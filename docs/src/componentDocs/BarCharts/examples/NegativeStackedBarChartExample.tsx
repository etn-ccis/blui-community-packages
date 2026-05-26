import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";

export const NegativeStackedBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      bars={[
        { dataKey: "Battery", stackId: "a" },
        { dataKey: "EV Charger1", stackId: "a" },
      ]}
      size="medium"
      xAxisKey="name"
      yAxisUnit="W"
      negative={false}
    />
  </ExampleShowcase>
);
