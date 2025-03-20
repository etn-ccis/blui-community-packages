import React from "react";
import { ExampleShowcase } from "../../../shared";
import { PieChart } from '../../../../node_modules/@blui-community/bl-charts-components/src/core/PieChart';
import { data } from "../../data/PieChartData";

export const SimplePieChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <PieChart data={data} size="medium" donut={false} />
  </ExampleShowcase>
);
