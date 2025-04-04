import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChart } from "../../../../../packages/bl-charts-components/src/core/LineChart";
import { data } from "../../data/data";

export const LineWithMultipleItemTooltipExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="standard"
      data={data}
      lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
      ]}
      xAxisKey="name"
      tooltipType="multi"
      legendType="standard"
      yAxisUnit="W"
      dots={true}
    />
  </ExampleShowcase>
);
