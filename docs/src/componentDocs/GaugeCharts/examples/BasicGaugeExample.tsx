import React from "react";
import { ExampleShowcase } from "../../../shared";
import { GuageChart } from "@blui-community/bl-charts-components";

export const BasicGaugeExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center", gap: 4 }}>
    <GuageChart value={83452} max={115000} unit="kW" color="#005EB8" />
  </ExampleShowcase>
);
