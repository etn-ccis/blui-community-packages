import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { GaugeChartWithInfoThresholdExample } from "./GaugeChartWithInfoThresholdExample";

const codeSnippet = `{/* Info variant: status tag + info icon with tooltip and subtitle */}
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

<GaugeChart
    value={93}
    max={100}
    thresholds={thresholds}
    thresholdLabelVariant="info"
    tooltipText={tooltipText}
    startAngle={215}
    height={280}
    centerY="55%"
    belowValue="Subtitle"
    aboveValue={
        <ListItemTag
            label="HEALTHY"
            backgroundColor={\`\${Colors.green[700]}1A\`}
            fontColor={Colors.green[700]}
        />
    }
/>

<GaugeChart
    value={73}
    max={100}
    thresholds={thresholds}
    thresholdLabelVariant="info"
    tooltipText={tooltipText}
    startAngle={215}
    height={280}
    centerY="55%"
    belowValue="Subtitle"
    aboveValue={
        <ListItemTag label="MEDIUM RISK" backgroundColor={Colors.yellow[500]} />
    }
/>

<GaugeChart
    value={55}
    max={100}
    thresholds={thresholds}
    thresholdLabelVariant="info"
    tooltipText={tooltipText}
    startAngle={215}
    height={280}
    centerY="55%"
    belowValue="Subtitle"
    aboveValue={
        <ListItemTag label="HIGH RISK" backgroundColor={Colors.red[500]} />
    }
/>`;

export const GaugeChartWithInfoThreshold = (): JSX.Element => (
  <Box>
    <GaugeChartWithInfoThresholdExample />
    <Box sx={{ pb: 2 }}>
      Use <code>thresholdLabelVariant="info"</code> with a{" "}
      <code>thresholds</code> array and <code>tooltipText</code> to show an info
      icon with tooltip guidance next to the value. Pass an{" "}
      <code>aboveValue</code> (such as a <code>ListItemTag</code>) to display a
      status tag alongside the info icon.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="2-6,8-16" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/GaugeChartWithInfoThresholdExample.tsx"
    />
  </Box>
);
