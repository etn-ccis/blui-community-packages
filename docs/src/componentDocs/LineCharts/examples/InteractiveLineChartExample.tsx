import React from "react";
import { ExampleShowcase } from "../../../shared";
import LineWithCustomLegend from "../../LineCharts/chartCode/LineWithCustomLegend";
import { data } from "../../data/data";

export const InteractiveLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineWithCustomLegend
      data={data}
      lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
      ]}
      xAxisKey="name"
    />
  </ExampleShowcase>
);
