import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChart } from "@blui-community/bl-charts-components";
import { data } from "../../data/data";

export const VerticalUnderlayLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="standard"
      data={data}
      lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
      ]}
      underlays="vertical"
      startOfRange="Thu"
      endOfRange="Sat"
      underlayLine={true}
      xAxisKey="name"
      yAxisUnit="W"
      legendType="standard"
      dots={true}
    />
  </ExampleShowcase>
);
