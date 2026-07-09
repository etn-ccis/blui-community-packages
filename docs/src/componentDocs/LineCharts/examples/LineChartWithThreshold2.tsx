import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineChartWithThreshold2Example } from "./LineChartWithThreshold2Example";

const codeSnippet = `<LineChart
  type="standard"
  data={powerData}
  xAxisKey="name"
  xAxisInterval={5}
  legendType="none"
  tooltipType="single"
  yAxisUnit="kW"
  lines={[{ dataKey: "Power", stroke: "#005EB8" }]}
  thresholds={[
    { ifAbove: 110, color: "#F0CB2F" },
    { ifAbove: 215, color: "#CA3C3D" },
  ]}
  yReferenceLines={[
    { value: 110, label: "50%", style: "text" },
    { value: 215, label: "80%", style: "text" },
  ]}
/>`;

export const LineChartWithThreshold2 = (): JSX.Element => (
  <Box>
    <LineChartWithThreshold2Example />
    <Box sx={{ pb: 2 }}>
      This variant plots a single time-series line whose color changes as it
      crosses defined limits. The <b>thresholds</b> prop recolors the line to{" "}
      yellow above <b>110</b> and red above <b>215</b> to signal warning and
      critical ranges, while the <b>yReferenceLines</b> prop draws matching{" "}
      <b>text</b>-styled lines at those values, labeled <b>50%</b> and{" "}
      <b>80%</b>. A <b>single</b> tooltip reports the hovered value,{" "}
      <b>legendType</b> is set to <b>none</b> since there is one series, and{" "}
      <b>xAxisInterval</b> thins the category labels for a cleaner axis.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="9,10,11,12,13" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/LineChartWithThreshold2Example.tsx"
    />
  </Box>
);
