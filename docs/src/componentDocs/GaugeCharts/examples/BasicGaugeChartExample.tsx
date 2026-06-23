import React from "react";
import { ExampleShowcase } from "../../../shared";
import { GaugeChart } from "@blui-community/bl-charts-components";

export const BasicGaugeChartExample = (): JSX.Element => (
  <ExampleShowcase
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
      pt: 0,
    }}
  >
    <GaugeChart value={83452} max={115000} color="#005EB8" unit="kW" />
  </ExampleShowcase>
);
