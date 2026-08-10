import React from "react";
import { ExampleShowcase } from "../../../shared";
import { PieChart } from "@blui-community/bl-charts-components";
import { data } from "../../data/PieChartData";

export const RingChartVerticalLegendPercentageExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <PieChart
      data={data}
      size="large"
      variant="ring"
      legendValueOrientation="vertical"
      showLegendValue
      showLegendPercentage
    />
  </ExampleShowcase>
);
