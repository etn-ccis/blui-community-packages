import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { SimpleLineBarChartExample } from "./SimpleLineBarChartExample";

const codeSnippet = `<LineBarChart
    data={lineBarData}
    xAxisKey="name"
    bars={[
      { dataKey: "Consumption", unit: "kWh", fill: "#005EB8" }
    ]}
    lines={[
      { dataKey: "Temperature", unit: "℃", yAxisId: "right", stroke: "#E2721A" },
      { dataKey: "Humidity", unit: "%", yAxisId: "right2", stroke: "#00A651" }
    ]}
    yAxisUnit="kWh"
    showRightYAxis={true}
    tooltip={true}
    legend={true}
    size="large"
/>`;

export const SimpleLineBarChart = (): JSX.Element => (
  <Box>
    <SimpleLineBarChartExample />
    <Box sx={{ pb: 2 }}>
      The LineBarChart combines bar and line visualizations with support for 
      <b> dual Y-axes</b> and <b>per-series units</b>. Bars and lines can be 
      assigned to different axes (left, right, right2, etc.) and each series 
      can have its own unit that displays in tooltips. This example shows energy 
      consumption (bar) on the left axis and environmental data (lines) on the 
      right axes.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="4-11" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineBarCharts/examples/SimpleLineBarChartExample.tsx"
    />
  </Box>
);
