import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChart } from "@blui-community/bl-charts-components";

const monthlyData = [
  { name: "Jan", "Legend 1": 115, "Legend 2": 150, "Legend 3": 30 },
  { name: "Feb", "Legend 1": 160, "Legend 2": 65, "Legend 3": 80 },
  { name: "Mar", "Legend 1": 150, "Legend 2": 70, "Legend 3": 25 },
  { name: "Apr", "Legend 1": 170, "Legend 2": 90, "Legend 3": 45 },
  { name: "May", "Legend 1": 135, "Legend 2": 105, "Legend 3": 50 },
  { name: "Jun", "Legend 1": 155, "Legend 2": 80, "Legend 3": 76 },
];

export const LineChartWithThreshold1Example = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="standard"
      data={monthlyData}
      xAxisKey="name"
      lines={[
        { dataKey: "Legend 1", stroke: "#005EB8" },
        { dataKey: "Legend 2", stroke: "#A5B51C" },
        { dataKey: "Legend 3", stroke: "#E2721A" },
      ]}
      legendType="standard"
      tooltipType="multi"
      yAxisUnit="kW"
      horizontalUnderlayLine={true}
      thresholdOne={100}
      thresholdTwo={155}
      underlayTextOne={"50%"}
      underlayTextTwo={"80%"}
      // xAxisInterval={"preserveStartEnd"}
    />
  </ExampleShowcase>
);
