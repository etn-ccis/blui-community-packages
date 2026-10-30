import React from "react";
import { ExampleShowcase } from "../../../shared";
import { PieChart } from "@blui-community/bl-charts-components";
import { data } from "../../data/PieChartData";

export const PieChartVerticalLegendPercentageExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <PieChart
      data={data}
      size="large"
      legendValueOrientation="vertical"
      showLegendValue
      showLegendPercentage
    />
  </ExampleShowcase>
);
