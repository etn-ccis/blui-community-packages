import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineBarChart } from "@blui-community/bl-charts-components";
import { data } from "../../data/data";

export const MultiSeriesLineBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineBarChart
      data={data}
      xAxisKey="name"
      bars={[
        { dataKey: "Battery", fill: "#005EB8" },
        { dataKey: "Battery1", fill: "#A5B51C" },
      ]}
      lines={[
        { dataKey: "EV Charger", stroke: "#E2721A" },
      ]}
      yAxisUnit="W"
      tooltip={true}
      legend={true}
      size="large"
    />
  </ExampleShowcase>
);
