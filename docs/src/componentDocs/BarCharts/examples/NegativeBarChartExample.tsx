import React from "react";
import { ExampleShowcase } from "../../../shared";
import { BarChart } from "@blui-community/bl-charts-components";

const data = [
  { name: "Mon", "EV Charger": -900 },
  { name: "Tue", "EV Charger": -1200 },
  { name: "Wed", "EV Charger": -800 },
  { name: "Thu", "EV Charger": -1500 },
  { name: "Fri", "EV Charger": -1100 },
  { name: "Sat", "EV Charger": -70 },
  { name: "Sun", "EV Charger": -1000 },
];

export const NegativeBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      xAxisKey="name"
      yAxisUnit="W"
      size="large"
      bars={[{ dataKey: "EV Charger", label: "EV Charger (Negative)" }]}
      tooltip
    />
  </ExampleShowcase>
);
