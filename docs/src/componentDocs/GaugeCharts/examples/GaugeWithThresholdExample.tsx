import { ExampleShowcase } from "../../../shared";
import { Gauge } from "@blui-community/bl-charts-components";

export const GaugeWithThresholdExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center", gap: 4 }}>
    {/* Green: >80% */}
    <Gauge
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
    <Gauge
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
    <Gauge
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
