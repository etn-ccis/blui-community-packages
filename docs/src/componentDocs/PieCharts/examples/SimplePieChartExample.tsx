import React from "react";
import { ExampleShowcase } from "../../../shared";
import { PieChart } from "../../../../../packages/bl-charts-components/src/core";
import { data } from "../../data/PieChartData";

export const SimplePieChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <PieChart data={data} size="medium" donut={false} />
  </ExampleShowcase>
);
