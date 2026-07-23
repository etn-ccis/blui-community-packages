import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";

export const BarChartWithThresholdExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={data}
      xAxisKey="name"
      yAxisUnit="W"
      size="large"
      bars={[{ dataKey: "Battery" }]}
         thresholds={[{ ifAbove: 3000 }]}
      tooltip
      legend
    />
  </ExampleShowcase>
);
