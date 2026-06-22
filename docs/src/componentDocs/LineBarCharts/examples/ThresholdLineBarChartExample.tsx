import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineBarChart } from "@blui-community/bl-charts-components";
import { data } from "../../data/data";

export const ThresholdLineBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineBarChart
      data={data}
      xAxisKey="name"
      bars={[{ dataKey: "Battery", fill: "#005EB8" }]}
      lines={[{ dataKey: "EV Charger", stroke: "#E2721A" }]}
      yAxisUnit="W"
      tooltip={true}
      legend={true}
      threshold={3000}
      thresholdColor="#CA3C3D"
    />
  </ExampleShowcase>
);
