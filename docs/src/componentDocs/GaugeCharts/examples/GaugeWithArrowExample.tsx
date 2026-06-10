import React from "react";
import { ExampleShowcase } from "../../../shared";
import { GaugeChart } from "@blui-community/bl-charts-components";

export const GaugeWithArrowExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center", gap: 4 }}>
    <GaugeChart value={83452} max={111270} unit="kW" width={322} height={177} />
  </ExampleShowcase>
);
