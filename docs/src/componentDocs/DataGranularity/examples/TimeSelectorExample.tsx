import React from "react";
import { ExampleShowcase } from "../../../shared";
import { TimeSelector } from "../../../../../packages/bl-charts-components/src/core";

export const TimeSelectorExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <TimeSelector graphWidth={900} />
  </ExampleShowcase>
);
