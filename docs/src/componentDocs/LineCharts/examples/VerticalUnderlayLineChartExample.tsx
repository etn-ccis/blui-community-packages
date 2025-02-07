import React from "react";
import { ExampleShowcase } from "../../../shared";
import LineWithVerticalUnderlay from "../../LineCharts/chartCode/LineWithVerticalUnderlay";
import { data } from "../../data/data";

export const VerticalUnderlayLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineWithVerticalUnderlay
      data={data}
      lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
      ]}
      startOfRange="Wed"
      endOfRange="Sat"
      tooltip={true}
      size="medium"
      xAxisKey="name"
      yAxisUnit="W"
    />
  </ExampleShowcase>
);
