import React from "react";
import { ExampleShowcase } from "../../../shared";
import { Gauge } from "@blui-community/bl-charts-components";

export const BasicGaugeExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center", gap: 4 }}>
    <Gauge value={75} unit="%" color="#005EB8" />
    <Gauge value={45} unit="kW" color="#4caf50" />
    <Gauge value={90} unit="°C" color="#f44336" />
  </ExampleShowcase>
);
