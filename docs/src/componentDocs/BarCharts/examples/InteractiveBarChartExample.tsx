import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";

export const InteractiveBarChartExample = (): JSX.Element => {
  return (
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarChart
        data={data}
        legend
        bars={[
          { dataKey: "Battery", stackId: "a" },
          { dataKey: "EV Charger", stackId: "b" },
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
