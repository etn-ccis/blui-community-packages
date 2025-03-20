import React from "react";
import { ExampleShowcase } from "../../../shared";
import { BarChart } from '../../../../node_modules/@blui-community/bl-charts-components/src/core/BarChart';
import { data } from "../../data/data";

export const StackedBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      bars={[
        { dataKey: "Battery", stroke: "#0088f2", stackId: "a" },
        { dataKey: "EV Charger", stroke: "#f0cb2f", stackId: "a" },
      ]}
      size="medium"
      xAxisKey="name"
      yAxisUnit="W"
    />
  </ExampleShowcase>
);
