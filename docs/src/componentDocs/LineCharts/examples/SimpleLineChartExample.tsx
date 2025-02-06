import React from "react";
import { ExampleShowcase } from "../../../shared";
import SimpleLineChart from "../../LineCharts/chartCode/SimpleLineChart";
import { data } from "../../data/data";

export const SimpleLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <SimpleLineChart
      data={data}
      xAxisKey="name"
      lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
      ]}
    />
  </ExampleShowcase>
);
