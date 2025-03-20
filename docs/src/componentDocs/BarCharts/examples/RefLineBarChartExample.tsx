import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from '../../../../node_modules/@blui-community/bl-charts-components/src/core/BarChart';

export const RefLineBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      bars={[{ dataKey: "Battery", stroke: "#0088f2" }]}
      xAxisKey="name"
      yAxisUnit="W"
      yRefLabelText="YrefLine"
      xRefLabelText="XrefLine"
      xRefLineValue="Fri"
      yRefLineValue={500}
    />
  </ExampleShowcase>
);
