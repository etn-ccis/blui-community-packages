import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineChart } from "@blui-community/bl-charts-components";
import { data } from "../../data/data";
import { AccountBalance, ArtTrack, Person } from "@mui/icons-material";

export const HorizontalUnderlayLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="standard"
      data={data}
      lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
      ]}
      thresholdOne={7000}
      thresholdTwo={8500}
      underlays="horizontal"
      underlayLine={true}
      xAxisKey="name"
      dots={true}
      legendType="standard"
      yAxisUnit="W"
      thresholdOneIcon={<AccountBalance fontSize="small" />}
      thresholdTwoIcon={<Person fontSize="small" />}
      criticalRangeIcon={<ArtTrack fontSize="small" />}
    />
  </ExampleShowcase>
);
