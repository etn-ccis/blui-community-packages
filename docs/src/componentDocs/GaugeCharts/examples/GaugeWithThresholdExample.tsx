import React from "react";
import { ExampleShowcase } from "../../../shared";
import { Gauge } from "@blui-community/bl-charts-components";

export const GaugeWithThresholdExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center", gap: 4 }}>
    {/* Green: >80% */}
    <Gauge
      value={105000}
      max={115000}
      unit="kW"
      isThreshold
      startAngle={225}
      endAngle={-45}
      height={280}
      centerY="55%"
    />
    {/* Yellow: 55-80% */}
    <Gauge
      value={75000}
      max={115000}
      unit="kW"
      isThreshold
      startAngle={225}
      endAngle={-45}
      height={280}
      centerY="55%"
    />
    {/* Red: <55% */}
    <Gauge
      value={50000}
      max={115000}
      unit="kW"
      isThreshold
      startAngle={225}
      endAngle={-45}
      height={280}
      centerY="55%"
    />
  </ExampleShowcase>
);
