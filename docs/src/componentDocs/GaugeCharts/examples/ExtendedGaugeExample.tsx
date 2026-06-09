import React from "react";
import { ExampleShowcase } from "../../../shared";
import { Gauge } from "@blui-community/bl-charts-components";

export const ExtendedGaugeExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center", gap: 4 }}>
    <Gauge
      value={83452}
      max={115000}
      unit="kW"
      color="#005EB8"
      startAngle={200}
      endAngle={-20}
      height={280}
      centerY="55%"
    />
  </ExampleShowcase>
);
