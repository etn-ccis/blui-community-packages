import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "../../../../../packages/bl-charts-components/src/core";

export const InteractiveBarChartExample = (): JSX.Element => {
  return (
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarChart
        data={data}
        legend
        bars={[
          { dataKey: "Battery", stroke: "#0088f2", stackId: "a" },
          { dataKey: "EV Charger", stroke: "#f0cb2f", stackId: "b" },
        ]}
        size="medium"
        xAxisKey="name"
        yAxisUnit="W"
        yRefLineStyle="text"
        xRefLineStyle="text"
      />
    </ExampleShowcase>
  );
};
