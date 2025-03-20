import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from '../../../../node_modules/@blui-community/bl-charts-components/src/core/BarChart';

export const SimpleBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      xAxisKey="name"
      bars={[{ dataKey: "Battery", stroke: "#0088f2" }]}
    />
  </ExampleShowcase>
);
