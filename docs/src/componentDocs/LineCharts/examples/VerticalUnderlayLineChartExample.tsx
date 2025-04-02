import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChartFullConfig } from "../../../../../packages/bl-charts-components/src/core/LineChart";
import { data } from "../../data/data";

export const VerticalUnderlayLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChartFullConfig
      data={data}
      lines={[
          { dataKey: "Battery", stroke: "#0088f2" },
          { dataKey: "EV Charger", stroke: "#f0cb2f" },
          { dataKey: "Battery1", stroke: "#f47721" },
      ]}
      underlays="vertical"
      startOfRange="Wed"
      endOfRange="Sat"
      xAxisKey="name"
      yAxisUnit="W"
      legendType="standard"
      dots={true}
    />
  </ExampleShowcase>
);
