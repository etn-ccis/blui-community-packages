import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "../../../../../packages/bl-charts-components/src/core";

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
      yRefLineStyle="chip"
      xRefLineStyle="chip"
    />
  </ExampleShowcase>
);
