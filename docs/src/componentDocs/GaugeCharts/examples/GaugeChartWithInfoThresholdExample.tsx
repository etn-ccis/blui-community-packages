import { ExampleShowcase } from "../../../shared";
import { GaugeChart } from "@blui-community/bl-charts-components";

export const GaugeChartWithInfoThresholdExample = (): JSX.Element => (
  <ExampleShowcase
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
      pt: 0,
    }}
  >
    {/* Green threshold with info icon and subtitle */}
    <GaugeChart
      value={93}
      max={100}
      isThreshold
      thresholdLabelVariant="info"
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      subtitle="Subtitle"
    />
    {/* Yellow threshold with info icon and subtitle */}
    <GaugeChart
      value={73}
      max={100}
      isThreshold
      thresholdLabelVariant="info"
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      subtitle="Subtitle"
    />
    {/* Red threshold with info icon and subtitle */}
    <GaugeChart
      value={55}
      max={100}
      isThreshold
      thresholdLabelVariant="info"
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      subtitle="Subtitle"
    />
  </ExampleShowcase>
);
