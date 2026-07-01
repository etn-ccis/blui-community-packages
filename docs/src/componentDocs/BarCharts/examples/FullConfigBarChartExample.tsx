import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";

export const FullConfigBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      bars={[
        { dataKey: "Battery", stackId: "a" },
        { dataKey: "EV Charger", stackId: "b" },
      ]}
      xAxisKey="name"
      yAxisUnit="W"
      yRefLabelText="YrefLineYrefLineYrefLineYrefLineYrefLine"
      xRefLabelText="XrefLine"
      xRefLineValue="Fri"
      yRefLineValue={500}
      size="large"
      legend={true}
      tooltip={true}
    />
  </ExampleShowcase>
);
