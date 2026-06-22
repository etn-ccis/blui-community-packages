import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineBarChart } from "@blui-community/bl-charts-components";
import { data } from "../../data/data";

export const StackedLineBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineBarChart
      data={data}
      xAxisKey="name"
      bars={[
        { dataKey: "Battery", fill: "#005EB8", stackId: "stack1" },
        { dataKey: "Battery1", fill: "#A5B51C", stackId: "stack1" },
      ]}
      lines={[{ dataKey: "EV Charger", stroke: "#E2721A" }]}
      yAxisUnit="W"
      tooltip={true}
      legend={true}
      size="large"
    />
  </ExampleShowcase>
);
