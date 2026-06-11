import { ExampleShowcase } from "../../../shared";
import { GaugeChart } from "@blui-community/bl-charts-components";

export const ExtendedGaugeExample = (): JSX.Element => (
  <ExampleShowcase
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
      pt: 0,
    }}
  >
    <GaugeChart
      value={83452}
      max={115000}
      unit="kW"
      color="#005EB8"
      startAngle={200}
      endAngle={-20}
      height={280}
      centerY="55%"
    />
  </ExampleShowcase>
);
