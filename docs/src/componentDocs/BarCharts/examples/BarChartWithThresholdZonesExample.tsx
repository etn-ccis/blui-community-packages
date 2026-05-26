import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";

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
          color: "#4CAF50",
          icon: <CheckCircleIcon fontSize="small" />,
        },
        {
          min: 2000,
          max: 3000,
          color: "#FF9800",
          icon: <WarningIcon fontSize="small" />,
        },
        {
          min: 3000,
          max: 4000,
          color: "#F44336",
          icon: <ErrorIcon fontSize="small" />,
        },
      ]}
      tooltip
      legend
    />
  </ExampleShowcase>
);
