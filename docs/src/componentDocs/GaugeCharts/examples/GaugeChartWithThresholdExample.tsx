import { ExampleShowcase } from "../../../shared";
import { GaugeChart } from "@blui-community/bl-charts-components";

export const GaugeChartWithThresholdExample = (): JSX.Element => (
  <ExampleShowcase
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
      pt: 0,
    }}
  >
    {/* Scale variant (default): shows threshold labels around the arc */}
    <GaugeChart
      value={93}
      max={100}
      isThreshold
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
    />
    {/* Yellow threshold with scale labels */}
    <GaugeChart
      value={76}
      max={100}
      isThreshold
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
    />
    {/* Red threshold with scale labels */}
    <GaugeChart
      value={55}
      max={100}
      isThreshold
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
    />
  </ExampleShowcase>
);
