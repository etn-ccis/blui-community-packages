import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChart } from "../../../../../packages/bl-charts-components/src/core/LineChart";
import { data } from "../../data/data";

export const SimpleLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="standard"
      data={data}
      xAxisKey="name"
      lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
      ]}
      legendType="standard"
      yAxisUnit="W"
    />
  </ExampleShowcase>
);
