import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChart } from "../../../../../packages/bl-charts-components/src/core/LineChart";
import { data } from "../../data/getDayChartData";

export const PredictiveFullConfigLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="predictive"
      data={data.fields}
      lines={[
        {
          dataKey: "Battery",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "BatteryMeasured",
          dataLabel2: "BatteryPredicted",
          stroke: "#f47721",
        },
        {
          dataKey: "EDF",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "EDFMeasured",
          dataLabel2: "EDFPredicted",
          stroke: "#39b620",
        },
      ]}
      xRefLineValue={1641054610}
      xRefLabelText="XrefLine"
      xRefLineStyle="chip"
      underlays="horizontal"
      underlayLine={true}
      legendType="interactive"
      tooltipType="single"
      xAxisKey="x"
      yAxisKey="y"
      yAxisUnit="W"
      dots={false}
    />
  </ExampleShowcase>
);
