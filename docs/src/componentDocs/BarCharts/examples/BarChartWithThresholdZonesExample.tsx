import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";

export const BarChartWithThresholdZonesExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      size="large"
      data={data}
      xAxisKey="name"
      yAxisUnit="W"
      bars={[{ dataKey: "Battery" }]}
      thresholds={[{ ifAbove: 2000 }, { ifAbove: 3000 }]}
      tooltip
    />
  </ExampleShowcase>
);
