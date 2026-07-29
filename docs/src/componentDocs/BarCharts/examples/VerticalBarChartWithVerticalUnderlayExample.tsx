import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import {
  BarChart,
  BarChartUnderlay,
} from "@blui-community/bl-charts-components";

export const VerticalBarChartWithVerticalUnderlayExample =
  (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarChart
        size="large"
        data={data}
        xAxisKey="name"
        yAxisUnit="W"
        orientation="vertical"
        bars={[{ dataKey: "Battery" }]}
        underlay={
          <BarChartUnderlay orientation="vertical" thresholds={["Tue", "Thu"]} />
        }
        tooltip
      />
    </ExampleShowcase>
  );