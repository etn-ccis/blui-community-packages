import { ExampleShowcase } from "../../../shared";
import {
  BarChart,
  BarChartUnderlay,
} from "@blui-community/bl-charts-components";

const data = [
  { name: "00:00", Battery: 3490 },
  { name: "04:00", Battery: 3000 },
  { name: "08:00", Battery: 2780 },
  { name: "12:00", Battery: 2390 },
  { name: "16:00", Battery: 4000 },
  { name: "20:00", Battery: 2000 },
  { name: "24:00", Battery: 1890 },
];

export const HorizontalBarChartWithVerticalUnderlayExample =
  (): JSX.Element => (
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarChart
        size="large"
        data={data}
        xAxisKey="name"
        yAxisUnit="W"
        orientation="horizontal"
        bars={[{ dataKey: "Battery" }]}
        underlay={
          <BarChartUnderlay orientation="vertical" thresholds={[2000, 3000]} />
        }
        tooltip
      />
    </ExampleShowcase>
  );
