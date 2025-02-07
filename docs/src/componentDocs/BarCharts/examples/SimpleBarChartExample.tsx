import React from "react";
import { ExampleShowcase } from "../../../shared";
import Barchart from "../chartCode/Barchart";
import { data } from "../../data/data";

export const SimpleBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <Barchart
      data={data}
      xAxisKey="name"
      bars={[{ dataKey: "Battery", stroke: "#0088f2" }]}
    />
  </ExampleShowcase>
);
