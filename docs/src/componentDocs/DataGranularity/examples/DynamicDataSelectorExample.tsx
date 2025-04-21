import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/generatedData";
import { LineChart } from "../../../../../packages/bl-charts-components/src/core";

export const DynamicDataSelectorExample = (): JSX.Element => (
  <ExampleShowcase>
    {/* <TimeSelector graphWidth={900} /> */}
    <LineChart
      tooltip
      type="dynamic"
      data={data}
      lines={[{ dataKey: "avg", stroke: "#0088f2" }]}
      xAxisKey="timestamp"
      graphWidth={900}
      graphHeight={500}
      dots={false}
      tooltipType="multi"
    />
  </ExampleShowcase>
);
