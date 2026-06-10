import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChart } from "@blui-community/bl-charts-components";
import { data } from "../../data/data";

export const SimpleLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="standard"
      data={data}
      xAxisKey="name"
      lines={[
        { dataKey: "Battery", stroke: "#005EB8" },
        { dataKey: "EV Charger", stroke: "#A5B51C" },
        { dataKey: "Battery1", stroke: "#E2721A" },
      ]}
      legendType="standard"
      yAxisUnit="W"
    />
  </ExampleShowcase>
);
