import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChart } from "@blui-community/bl-charts-components";
import NightlightRoundIcon from "@mui/icons-material/NightlightRound";
import WbSunnyIcon from "@mui/icons-material/WbSunny";

const dailyEnergyData = [
  {
    name: "00:00",
    Electric_Grid: 100,
    EV_Chargers: 100,
    Solar_Panels: 100,
    xStorage: 80,
    Other_Loads: 60,
  },
  {
    name: "02:00",
    Electric_Grid: 100,
    EV_Chargers: 100,
    Solar_Panels: 100,
    xStorage: 82,
    Other_Loads: 62,
  },
  {
    name: "04:00",
    Electric_Grid: 100,
    EV_Chargers: 100,
    Solar_Panels: 100,
    xStorage: 85,
    Other_Loads: 65,
  },
  {
    name: "06:00",
    Electric_Grid: 105,
    EV_Chargers: 98,
    Solar_Panels: 105,
    xStorage: 90,
    Other_Loads: 70,
  },
  {
    name: "08:00",
    Electric_Grid: 150,
    EV_Chargers: 95,
    Solar_Panels: 120,
    xStorage: 95,
    Other_Loads: 75,
  },
  {
    name: "10:00",
    Electric_Grid: 165,
    EV_Chargers: 90,
    Solar_Panels: 135,
    xStorage: 100,
    Other_Loads: 80,
  },
  {
    name: "12:00",
    Electric_Grid: 140,
    EV_Chargers: 85,
    Solar_Panels: 150,
    xStorage: 110,
    Other_Loads: 90,
  },
  {
    name: "14:00",
    Electric_Grid: 195,
    EV_Chargers: 10,
    Solar_Panels: 150,
    xStorage: 120,
    Other_Loads: 100,
  },
  {
    name: "16:00",
    Electric_Grid: 180,
    EV_Chargers: 60,
    Solar_Panels: 160,
    xStorage: 115,
    Other_Loads: 95,
  },
  {
    name: "18:00",
    Electric_Grid: 150,
    EV_Chargers: 80,
    Solar_Panels: 150,
    xStorage: 100,
    Other_Loads: 85,
  },
  {
    name: "20:00",
    Electric_Grid: 160,
    EV_Chargers: 90,
    Solar_Panels: 140,
    xStorage: 95,
    Other_Loads: 80,
  },
  {
    name: "22:00",
    Electric_Grid: 150,
    EV_Chargers: 95,
    Solar_Panels: 120,
    xStorage: 90,
    Other_Loads: 75,
  },
  {
    name: "24:00",
    Electric_Grid: 110,
    EV_Chargers: 100,
    Solar_Panels: 100,
    xStorage: 85,
    Other_Loads: 70,
  },
];

export const DailyEnergyLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="standard"
      data={dailyEnergyData}
      xAxisKey="name"
      lines={[
        { dataKey: "Electric_Grid", stroke: "#005EB8" },
        { dataKey: "EV_Chargers", stroke: "#A5B51C" },
        { dataKey: "Solar_Panels", stroke: "#E2721A" },
        { dataKey: "xStorage", stroke: "#00998F" },
        { dataKey: "Other_Loads", stroke: "#F0A920" },
      ]}
      lineType="monotone"
      startOfRange="06:00"
      endOfRange="18:00"
      xRefLineValue="22:00"
      xRefLabelText="Current Time"
      xRefLineStyle="chip"
      legendType="interactive"
      tooltipType="multi"
      yAxisUnit="kW"
      underlays="vertical"
      xAxisInterval={"preserveEnd"}
      thresholdOneIcon={<NightlightRoundIcon />}
      thresholdTwoIcon={<WbSunnyIcon />}
      criticalRangeIcon={<NightlightRoundIcon />}
      chartWidth={780}
    />
  </ExampleShowcase>
);
