import React from "react";
import { ExampleShowcase } from "../../../shared";
import { BarChart } from "@blui-community/bl-charts-components";

const data = [
  { name: "Mon", Battery: 200, "EV Charger": 120 },
  { name: "Tue", Battery: 380, "EV Charger": 150 },
  { name: "Wed", Battery: 420, "EV Charger": 180 },
  { name: "Thu", Battery: 550, "EV Charger": 220 },
  { name: "Fri", Battery: 480, "EV Charger": 200 },
  { name: "Sat", Battery: 350, "EV Charger": 160 },
  { name: "Sun", Battery: 280, "EV Charger": 140 },
];

export const FullConfigBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      // Data configuration
      data={data}
      bars={[
        { dataKey: "Battery", stackId: "a", label: "Battery Usage" },
        { dataKey: "EV Charger", stackId: "a", label: "EV Charger Usage" },
      ]}
      xAxisKey="name"
      // Y-axis formatting
      yAxisUnit="kWh"
      yAxisUnitPrefix="$"
      yAxisValueFormatter={(value) => value.toLocaleString()}
      yAxisDomain={[0, 1000]}
      // X-axis formatting
      xAxisValueFormatter={(value) => String(value).substring(0, 3)}
      // Chart dimensions & appearance
      size="large"
      chartWidth={800}
      chartHeight={450}
      barSize={28}
      barGap={6}
      gridLineCount={6}
      // Legend & tooltip
      legend={true}
      legendType="checkbox"
      tooltip={true}
      tooltipFormatter={(value, dataKey) =>
        `${dataKey}: ${value.toLocaleString()} kWh`
      }
      // Reference lines (using deprecated props)
      yRefLineValue={600}
      yRefLabelText="Target"
      yRefLineStyle="chip"
      xRefLineValue="Thu"
      xRefLabelText="Midweek"
      xRefLineStyle="chip"
      // Threshold
      threshold={700}
      thresholdColor="#ca3c3d"
      // Accessibility
      ariaLabel="Weekly energy usage bar chart showing Battery and EV Charger consumption"
    />
  </ExampleShowcase>
);
