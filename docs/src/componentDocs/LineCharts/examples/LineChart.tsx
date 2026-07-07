import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineChartExample } from "./LineChartExample";

const codeSnippet = `<LineChart
  type="standard"
  data={monthlyData}
  xAxisKey="name"
  legendType="standard"
  tooltipType="multiple"
  yAxisUnit="kW"
  gridLineCount={7}
  lineWidth={2}
  yAxisUnitPrefix={false}
  yAxisDomain={[0, 180]}
  lines={[
    { dataKey: "Legend 1", stroke: "#005EB8" },
    { dataKey: "Legend 2", stroke: "#A5B51C" },
    { dataKey: "Legend 3", stroke: "#E2721A" },
  ]}
/>`;

export const LineChart = (): JSX.Element => (
  <Box>
    <LineChartExample />
    <Box sx={{ pb: 2 }}>
      This example plots three data series against a shared category axis. The
      required props <b>xAxisKey</b> and <b>lines</b> map the data to the chart,
      while additional props customize its appearance and behavior: a{" "}
      <b>standard</b> legend and a <b>multiple</b>-item tooltip aid readability,{" "}
      <b>yAxisUnit</b> labels the y-axis in <b>kW</b>, and <b>yAxisDomain</b>{" "}
      fixes its range. The <b>gridLineCount</b> and <b>lineWidth</b> props tune
      the grid density and stroke weight for a cleaner presentation.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="3,4,5" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/LineChartExample.tsx"
    />
  </Box>
);
