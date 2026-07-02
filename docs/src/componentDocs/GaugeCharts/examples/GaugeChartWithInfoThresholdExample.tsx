import { ExampleShowcase } from "../../../shared";
import * as Colors from "@brightlayer-ui/colors";
import { ListItemTag } from "@brightlayer-ui/react-components";
import { GaugeChart } from "@blui-community/bl-charts-components";

const thresholds = [
  { ifBelow: 60, color: Colors.red[500] },
  { ifBelow: 80, color: Colors.yellow[500] },
  { color: Colors.green[700] },
];

const tooltipText = (
  <>
    High Risk: 0-60
    <br />
    Medium Risk: 61-80
    <br />
    Healthy: 81-100
  </>
);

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
      thresholds={thresholds}
      thresholdLabelVariant="info"
      tooltipText={tooltipText}
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      belowValue="Subtitle"
      aboveValue={
        <ListItemTag
          label="HEALTHY"
          backgroundColor={`${Colors.green[700]}1A`}
          fontColor={Colors.green[700]}
        />
      }
    />
    {/* Yellow threshold with info icon and subtitle */}
    <GaugeChart
      value={73}
      max={100}
      thresholds={thresholds}
      thresholdLabelVariant="info"
      tooltipText={tooltipText}
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      belowValue="Subtitle"
      aboveValue={
        <ListItemTag label="MEDIUM RISK" backgroundColor={Colors.yellow[500]} />
      }
    />
    {/* Red threshold with info icon and subtitle */}
    <GaugeChart
      value={55}
      max={100}
      thresholds={thresholds}
      thresholdLabelVariant="info"
      tooltipText={tooltipText}
      startAngle={215}
      endAngle={-35}
      height={280}
      centerY="55%"
      belowValue="Subtitle"
      aboveValue={
        <ListItemTag label="HIGH RISK" backgroundColor={Colors.red[500]} />
      }
    />
  </ExampleShowcase>
);
