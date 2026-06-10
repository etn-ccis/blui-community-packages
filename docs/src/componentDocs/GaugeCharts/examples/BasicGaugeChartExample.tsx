import React from "react";
import { ExampleShowcase } from "../../../shared";
import { GaugeChart } from "@blui-community/bl-charts-components";

export const BasicGaugeChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center", gap: 4 }}>
    <GaugeChart value={83452} max={115000} unit="kW" color="#005EB8" />
  </ExampleShowcase>
);
