import { ExampleShowcase } from "../../../shared";
import {
  dataVisLightPalette,
  LineBarComposedChart,
} from "@blui-community/bl-charts-components";

const data = [
  { name: "Jan", Legend1: 400, Legend2: 300, Legend3: 200 },
  { name: "Feb", Legend1: 300, Legend2: 200, Legend3: 221 },
  { name: "Mar", Legend1: 200, Legend2: 9.8, Legend3: 229 },
  { name: "Apr", Legend1: 278, Legend2: 390, Legend3: 200 },
  { name: "May", Legend1: 189, Legend2: 480, Legend3: 218 },
  { name: "Jun", Legend1: 239, Legend2: 380, Legend3: 250 },
];

export const StackedLineBarComposedChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineBarComposedChart
      data={data}
      xAxisKey="name"
      bars={[
        {
          dataKey: "Legend1",
          fill: dataVisLightPalette.primaryBlue,
          stackId: "stack1",
          unit: "kWh",
        },
        {
          dataKey: "Legend2",
          fill: dataVisLightPalette.citron,
          stackId: "stack1",
          unit: "kWh",
        },
      ]}
      lines={[
        { dataKey: "Legend3", stroke: dataVisLightPalette.sunset, unit: "W" , yAxisId: "right8" },
      ]}
      tooltip={true}
      legend={true}
      legendType="standard"
      size="large"
      showRightYAxis={true}

    />
  </ExampleShowcase>
);
