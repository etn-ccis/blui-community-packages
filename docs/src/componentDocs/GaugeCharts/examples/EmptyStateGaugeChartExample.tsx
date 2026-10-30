import React from "react";
import { ExampleShowcase } from "../../../shared";
import { GaugeChart } from "@blui-community/bl-charts-components";

export const EmptyStateGaugeChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <GaugeChart value={NaN} max={115000} unit="kW" />
  </ExampleShowcase>
);
