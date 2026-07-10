import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineChartWithThreshold1Example } from "./LineChartWithThreshold1Example";

const codeSnippet = `<LineChart
  type="standard"
  data={monthlyData}
  xAxisKey="name"
  legendType="standard"
  tooltipType="multiple"
  yAxisUnit="kW"
  lines={[
    { dataKey: "Legend 1", stroke: "#005EB8" },
    { dataKey: "Legend 2", stroke: "#A5B51C" },
    { dataKey: "Legend 3", stroke: "#E2721A" },
  ]}
  yReferenceLines={[
    { value: 100, label: "50%", style: "text" },
    { value: 155, label: "80%", style: "text" },
  ]}
/>`;

export const LineChartWithThreshold1 = (): JSX.Element => (
  <Box>
    <LineChartWithThreshold1Example />
    <Box sx={{ pb: 2 }}>
      This example adds horizontal threshold markers to a standard multi-series
      line chart. The required props <b>xAxisKey</b> and <b>lines</b> map the
      data to the chart, while the <b>yReferenceLines</b> prop draws two{" "}
      <b>text</b>-styled lines at <b>100</b> and <b>155</b> on the y-axis,
      labeled <b>50%</b> and <b>80%</b> to flag key thresholds. A{" "}
      <b>standard</b> legend and a <b>multiple</b>-item tooltip aid readability,
      and <b>yAxisUnit</b> labels the y-axis in <b>kW</b>.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="3,4,5" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/LineChartWithThreshold1Example.tsx"
    />
  </Box>
);
