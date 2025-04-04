import React from "react";
import { ExampleShowcase } from "../../../shared";
// import LineWithFullConfig from '../../LineCharts/chartCode/LineWithFullConfig';
import { LineChart } from "../../../../../packages/bl-charts-components/src/core/LineChart";
import { data } from "../../data/data";

export const FullConfigLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="standard"
      data={data}
      lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
      ]}
      xAxisKey="name"
      xRefLineValue="Fri"
      yRefLineValue={5000}
      xRefLabelText="XrefLine"
      yRefLabelText="YrefLine"
      xRefLineStyle="chip"
      yRefLineStyle="chip"
      legendType="interactive"
      underlays="horizontal"
      underlayLine={true}
      tooltipType="multi"
      yAxisUnit="W"
      dots={true}
    />
  </ExampleShowcase>
);
