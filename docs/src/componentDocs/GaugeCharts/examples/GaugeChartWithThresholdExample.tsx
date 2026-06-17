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
    {/* Green: >80% */}
    <GaugeChart
      value={93}
      max={100}
      isThreshold
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      subtitle="Subtitle"
    />
    {/* Yellow: 61-80% */}
    <GaugeChart
      value={76}
      max={100}
      isThreshold
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      subtitle="Subtitle"
    />
    {/* Red: <=60% */}
    <GaugeChart
      value={55}
      max={100}
      isThreshold
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      subtitle="Subtitle"
    />
  </ExampleShowcase>
);
