import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChart } from "@blui-community/bl-charts-components";

const dailyEnergyData = [
  {
    name: "00:00",
    "Electric Grid": 100,
    "EV Chargers": 100,
    "Solar Panels": 100,
    xStorage: 80,
    "Other Loads": 60,
  },
  {
    name: "02:00",
    "Electric Grid": 100,
    "EV Chargers": 100,
    "Solar Panels": 100,
    xStorage: 82,
    "Other Loads": 62,
  },
  {
    name: "04:00",
    "Electric Grid": 100,
    "EV Chargers": 100,
    "Solar Panels": 100,
    xStorage: 85,
    "Other Loads": 65,
  },
  {
    name: "06:00",
    "Electric Grid": 105,
    "EV Chargers": 98,
    "Solar Panels": 105,
    xStorage: 90,
    "Other Loads": 70,
  },
  {
    name: "08:00",
    "Electric Grid": 150,
    "EV Chargers": 95,
    "Solar Panels": 120,
    xStorage: 95,
    "Other Loads": 75,
  },
  {
    name: "10:00",
    "Electric Grid": 165,
    "EV Chargers": 90,
    "Solar Panels": 135,
    xStorage: 100,
    "Other Loads": 80,
  },
  {
    name: "12:00",
    "Electric Grid": 140,
    "EV Chargers": 85,
    "Solar Panels": 150,
    xStorage: 110,
    "Other Loads": 90,
  },
  {
    name: "14:00",
    "Electric Grid": 195,
    "EV Chargers": 10,
    "Solar Panels": 150,
    xStorage: 120,
    "Other Loads": 100,
  },
  {
    name: "16:00",
    "Electric Grid": 180,
    "EV Chargers": 60,
    "Solar Panels": 160,
    xStorage: 115,
    "Other Loads": 95,
  },
  {
    name: "18:00",
    "Electric Grid": 150,
    "EV Chargers": 80,
    "Solar Panels": 150,
    xStorage: 100,
    "Other Loads": 85,
  },
  {
    name: "20:00",
    "Electric Grid": 160,
    "EV Chargers": 90,
    "Solar Panels": 140,
    xStorage: 95,
    "Other Loads": 80,
  },
  {
    name: "22:00",
    "Electric Grid": 150,
    "EV Chargers": 95,
    "Solar Panels": 120,
    xStorage: 90,
    "Other Loads": 75,
  },
  {
    name: "24:00",
    "Electric Grid": 110,
    "EV Chargers": 100,
    "Solar Panels": 100,
    xStorage: 85,
    "Other Loads": 70,
  },
];

export const DailyEnergyLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="standard"
      data={dailyEnergyData}
      xAxisKey="name"
      lines={[
        { dataKey: "Electric Grid", stroke: "#005EB8" },
        { dataKey: "EV Chargers", stroke: "#A5B51C" },
        { dataKey: "Solar Panels", stroke: "#E2721A" },
        { dataKey: "xStorage", stroke: "#00998F" },
        { dataKey: "Other Loads", stroke: "#F0A920" },
      ]}
      lineType="monotone"
      startOfRange="06:00"
      endOfRange="18:00"
      xRefLineValue="18:00"
      xRefLabelText="Current Time"
      xRefLineStyle="chip"
      legendType="interactive"
      tooltipType="multi"
      yAxisUnit="kW"
      underlays="vertical"
    />
  </ExampleShowcase>
);
