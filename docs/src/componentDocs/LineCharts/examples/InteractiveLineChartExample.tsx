import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChart } from "@blui-community/bl-charts-components";
import { data } from "../../data/data";

export const InteractiveLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="standard"
      data={data}
      lines={[
        { dataKey: "Battery", stroke: "#005EB8" },
        { dataKey: "EV Charger", stroke: "#A5B51C" },
        { dataKey: "Battery1", stroke: "#E2721A" },
      ]}
      xAxisKey="name"
      legendType="interactive"
      yAxisUnit="W"
      dots={true}
    />
  </ExampleShowcase>
);
