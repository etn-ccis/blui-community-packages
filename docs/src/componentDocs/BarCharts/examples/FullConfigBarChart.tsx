import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { FullConfigBarChartExample } from "./FullConfigBarChartExample";

const codeSnippet = `<BarChart
    // Data configuration
    data={data}
    bars={[
        { dataKey: "Battery", label: "Battery Usage" },
    ]}
    xAxisKey="name"
    // Y-axis formatting
    yAxisUnit="kWh"
    yAxisValueFormatter={(value) => value.toLocaleString()}
    yAxisDomain={[0, 800]}
    // X-axis formatting
    xAxisValueFormatter={(value) => String(value).substring(0, 3)}
    // Chart dimensions & appearance
    size="large"
    chartWidth={800}
    chartHeight={450}
    barSize={28}
    barGap={6}
    gridLineCount={6}
    // Legend & tooltip
    legend={true}
    legendType="interactive"
    tooltip={true}
    // Underlay
    underlay={<ChartUnderlay orientation="horizontal" thresholds={[300, 500]} />}
    // Reference lines
    xReferenceLines={[{ value: "Thu", label: "Midweek", style: "chip" }]}
    yReferenceLines={[{ value: 600, label: "Target", style: "chip" }]}
    // Thresholds
    thresholds={[{ ifAbove: 500 }]}
    // Accessibility
    ariaLabel="Weekly energy usage bar chart showing Battery and EV Charger consumption"
/>`;

export const FullConfigBarChart = (): JSX.Element => (
  <Box>
    <FullConfigBarChartExample />
    <Box sx={{ pb: 2 }}>
      This example demonstrates comprehensive BarChart configuration including
      axis formatting, reference lines, threshold-based coloring using the
      <code>thresholds</code> prop, default threshold coloring, custom
      dimensions, and accessibility props.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/FullConfigBarChartExample.tsx"
    />
  </Box>
);
