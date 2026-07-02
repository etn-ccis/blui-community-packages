import { ExampleShowcase } from "../../../shared";
import * as Colors from "@brightlayer-ui/colors";
import { ListItemTag } from "@brightlayer-ui/react-components";
import { GaugeChart } from "@blui-community/bl-charts-components";

const thresholds = [
  { ifBelow: 60, color: Colors.red[500] },
  { ifBelow: 80, color: Colors.yellow[500] },
  { color: Colors.green[700] },
];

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
      thresholds={thresholds}
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      aboveValue={
        <ListItemTag
          label="HEALTHY"
          backgroundColor={`${Colors.green[700]}1A`}
          fontColor={Colors.green[700]}
        />
      }
    />
    {/* Yellow threshold with scale labels */}
    <GaugeChart
      value={76}
      max={100}
      thresholds={thresholds}
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      aboveValue={
        <ListItemTag label="MEDIUM RISK" backgroundColor={Colors.yellow[500]} />
      }
    />
    {/* Red threshold with scale labels */}
    <GaugeChart
      value={55}
      max={100}
      thresholds={thresholds}
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      aboveValue={
        <ListItemTag label="HIGH RISK" backgroundColor={Colors.red[500]} />
      }
    />
  </ExampleShowcase>
);
