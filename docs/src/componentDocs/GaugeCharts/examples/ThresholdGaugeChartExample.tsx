import React from "react";
import { ExampleShowcase } from "../../../shared";
import { GaugeChart } from "@blui-community/bl-charts-components";

const thresholds = [
  { from: 0, to: 30, color: "#f44336" },
  { from: 30, to: 70, color: "#ff9800" },
  { from: 70, to: 100, color: "#4caf50" },
];

export const ThresholdGaugeChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center", gap: 4 }}>
    <GaugeChart
      value={25}
      label="Low"
      unit="%"
      size="small"
      thresholds={thresholds}
    />
    <GaugeChart
      value={50}
      label="Medium"
      unit="%"
      size="small"
      thresholds={thresholds}
    />
    <GaugeChart
      value={85}
      label="High"
      unit="%"
      size="small"
      thresholds={thresholds}
    />
  </ExampleShowcase>
);
