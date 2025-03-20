import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from '../../../../node_modules/@blui-community/bl-charts-components/src/core/BarChart';

export const NegativeStackedBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      bars={[
        { dataKey: "Battery", stroke: "#0088f2", stackId: "a" },
        { dataKey: "EV Charger1", stroke: "#f0cb2f", stackId: "a" },
      ]}
      size="medium"
      xAxisKey="name"
      yAxisUnit="W"
      negative={false}
    />
  </ExampleShowcase>
);
