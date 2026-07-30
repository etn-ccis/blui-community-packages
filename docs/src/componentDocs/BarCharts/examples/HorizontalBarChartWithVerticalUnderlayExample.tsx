import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import {
  BarChart,
  BarChartUnderlay,
} from "@blui-community/bl-charts-components";

export const HorizontalBarChartWithVerticalUnderlayExample =
  (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarChart
        size="large"
        data={data}
        xAxisKey="name"
        yAxisUnit="W"
        orientation="horizontal"
        bars={[{ dataKey: "Battery" }]}
        underlay={
          <BarChartUnderlay orientation="vertical" thresholds={[2000, 3000]} />
        }
        tooltip
      />
    </ExampleShowcase>
  );
