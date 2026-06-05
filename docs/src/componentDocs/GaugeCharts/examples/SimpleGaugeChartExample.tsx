import React from "react";
import { ExampleShowcase } from "../../../shared";
import { GaugeChart } from "@blui-community/bl-charts-components";

export const SimpleGaugeChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center", gap: 4 }}>
    <GaugeChart value={75} label="Power Usage" unit="%" size="large" />
  </ExampleShowcase>
);
