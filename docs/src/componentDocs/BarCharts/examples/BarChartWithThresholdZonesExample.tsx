import React from "react";
import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart, ChartUnderlay } from "@blui-community/bl-charts-components";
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
      underlay={
        <ChartUnderlay
          orientation="horizontal"
          thresholds={[2000, 3000]}
          lowerIcon={<CheckCircleIcon fontSize="small" />}
          middleIcon={<WarningIcon fontSize="small" />}
          upperIcon={<NotificationImportantIcon fontSize="small" />}
        />
      }
      tooltip
      legend
    />
  </ExampleShowcase>
);
