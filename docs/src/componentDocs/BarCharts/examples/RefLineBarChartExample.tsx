import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";

export const RefLineBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      bars={[{ dataKey: "Battery" }]}
      xAxisKey="name"
      yAxisUnit="W"
      size="large"
      yRefLabelText="YrefLine"
      xRefLabelText="XrefLine"
      xRefLineValue="Fri"
      yRefLineValue={500}
      yRefLineStyle="text"
      xRefLineStyle="text"
      tooltip
    />
  </ExampleShowcase>
);
