import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from '../../../../node_modules/@blui-community/bl-charts-components/src/core/BarChart';

export const InteractiveBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      legend
      bars={[
        { dataKey: "Battery", stroke: "#0088f2", stackId: "a" },
        { dataKey: "EV Charger", stroke: "#f0cb2f", stackId: "b" },
      ]}
      size="medium"
      xAxisKey="name"
      yAxisUnit="W"
    />
  </ExampleShowcase>
);
