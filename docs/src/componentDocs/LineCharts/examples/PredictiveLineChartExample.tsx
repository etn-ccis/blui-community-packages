import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChartFullConfig } from "../../../../../packages/bl-charts-components/src/core/LineChart";
import { data } from "../../data/getDayChartData";

export const PredictiveLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChartFullConfig
      data={data.fields}
      lines={[
        {
          dataKey: "Battery",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "BatteryMeasured",
          dataLabel2: "BatteryPredicted",
          stroke: "#0088f2",
        },
        {
          dataKey: "EDF",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "EDFMeasured",
          dataLabel2: "EDFPredicted",
          stroke: "#f0cb2f",
        },
      ]}
      legendType="standard"
      tooltipType="single"
      xAxisKey="x"
      yAxisKey="y"
      yAxisUnit="W"    
      />

  </ExampleShowcase>
);
