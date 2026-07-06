import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { GaugeChartWithThresholdExample } from "./GaugeChartWithThresholdExample";

const codeSnippet = `{/* Scale variant (default): boundary labels around the arc */}
const thresholds = [
    { ifBelow: 60, color: Colors.red[500] },
    { ifBelow: 80, color: Colors.yellow[500] },
    { color: Colors.green[700] },
];

<GaugeChart
    value={93}
    max={100}
    thresholds={thresholds}
    startAngle={215}
    height={280}
    centerY="55%"
    aboveValue={
        <ListItemTag
            label="HEALTHY"
            backgroundColor={\`\${Colors.green[700]}1A\`}
            fontColor={Colors.green[700]}
        />
    }
/>

<GaugeChart
    value={76}
    max={100}
    thresholds={thresholds}
    startAngle={215}
    height={280}
    centerY="55%"
    aboveValue={
        <ListItemTag label="MEDIUM RISK" backgroundColor={Colors.yellow[500]} />
    }
/>

<GaugeChart
    value={55}
    max={100}
    thresholds={thresholds}
    startAngle={215}
    height={280}
    centerY="55%"
    aboveValue={
        <ListItemTag label="HIGH RISK" backgroundColor={Colors.red[500]} />
    }
/>`;

export const GaugeChartWithThreshold = (): JSX.Element => (
  <Box>
    <GaugeChartWithThresholdExample />
    <Box sx={{ pb: 2 }}>
      Provide a <code>thresholds</code> array to color the arc based on the
      value. In <code>thresholdLabelVariant="scale"</code> mode (the default),
      the boundary labels appear around the arc. The order of the array decides
      which value ranges get which colors.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="5,11,27,39" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/GaugeChartWithThresholdExample.tsx"
    />
  </Box>
);
