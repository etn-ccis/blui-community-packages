import { ExampleShowcase } from "../../../shared";
import { BarChart } from "@blui-community/bl-charts-components";

export const EmptyStateBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={[]}
      xAxisKey="name"
      yAxisUnit="W"
      size="large"
      bars={[{ dataKey: "Battery" }]}
    />
  </ExampleShowcase>
);
