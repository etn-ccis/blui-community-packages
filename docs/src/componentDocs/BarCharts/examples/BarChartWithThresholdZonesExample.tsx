import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import NotificationImportantIcon from "@mui/icons-material/NotificationImportant";

export const BarChartWithThresholdZonesExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      size="large"
      data={data}
      xAxisKey="name"
      yAxisUnit="W"
      bars={[{ dataKey: "Battery" }]}
      thresholdZones={[
        {
          min: 0,
          max: 2000,
          color: "#39B620",
          icon: <CheckCircleIcon fontSize="small" />,
        },
        {
          min: 2000,
          max: 3000,
          color: "#F0CB2F",
          icon: <WarningIcon fontSize="small" />,
        },
        {
          min: 3000,
          max: 4000,
          color: "#CA3C3D",
          icon: <NotificationImportantIcon fontSize="small" />,
        },
      ]}
      tooltip
      legend
    />
  </ExampleShowcase>
);
