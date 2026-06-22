import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineBarChart } from "@blui-community/bl-charts-components";

// Local data with different scales for dual Y-axis demonstration
const lineBarData = [
  { name: "Mon", Battery: 4000, Efficiency: 85 },
  { name: "Tue", Battery: 3000, Efficiency: 78 },
  { name: "Wed", Battery: 2000, Efficiency: 92 },
  { name: "Thu", Battery: 2780, Efficiency: 88 },
  { name: "Fri", Battery: 1890, Efficiency: 75 },
  { name: "Sat", Battery: 2390, Efficiency: 82 },
  { name: "Sun", Battery: 3490, Efficiency: 90 },
];

export const SimpleLineBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineBarChart
      data={lineBarData}
      xAxisKey="name"
      bars={[{ dataKey: "Battery", fill: "#005EB8", yAxisId: "left" }]}
      lines={[{ dataKey: "Efficiency", stroke: "#E2721A", yAxisId: "right" }]}
      yAxisUnit="kWh"
      showRightYAxis={true}
      yAxisRightUnit="%"
      tooltip={true}
      legend={true}
      size="medium"
    />
  </ExampleShowcase>
);
