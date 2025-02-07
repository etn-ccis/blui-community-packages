import React from "react";
import { ExampleShowcase } from "../../../shared";
import LineWithHorizontalUnderlay from "../../LineCharts/chartCode/LineWithHorizontalUnderlay";
import { data } from "../../data/data";

export const HorizontalUnderlayLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineWithHorizontalUnderlay
      data={data}
      lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
      ]}
      thresholdOne={7000}
      thresholdTwo={8500}
      xAxisKey="name"
    />
  </ExampleShowcase>
);
