import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { FullConfigBarChartExample } from "./FullConfigBarChartExample";

const codeSnippet = `<BarChart
    // Data configuration
    data={data}
    bars={[
        { dataKey: "Battery", stackId: "a", label: "Battery Usage" },
        { dataKey: "EV Charger", stackId: "a", label: "EV Charger Usage" },
    ]}
    xAxisKey="name"
    // Y-axis formatting
    yAxisUnit="kWh"
    yAxisUnitPrefix="$"
    yAxisValueFormatter={(value) => value.toLocaleString()}
    yAxisDomain={[0, 1000]}
    // X-axis formatting
    xAxisValueFormatter={(value) => String(value).substring(0, 3)}
    // Chart dimensions & appearance
    size="large"
    chartWidth={800}
    chartHeight={450}
    barWidth={28}
    barGap={6}
    gridLineCount={6}
    // Legend & tooltip
    legend={true}
    legendType="checkbox"
    tooltip={true}
    tooltipFormatter={(value, dataKey) => \`\${dataKey}: \${value.toLocaleString()} kWh\`}
    // Reference lines
    referenceLines={[
        { axis: "y", value: 600, label: "Target", stroke: "#007bc1", strokeDasharray: "5 5" },
        { axis: "y", value: 800, label: "Max", stroke: "#ca3c3d", labelStyle: "chip" },
    ]}
    // Threshold
    threshold={700}
    thresholdColor="#ca3c3d"
    // Accessibility
    ariaLabel="Weekly energy usage bar chart showing Battery and EV Charger consumption"
/>`;

export const FullConfigBarChart = (): JSX.Element => (
  <Box>
    <FullConfigBarChartExample />
    <Box sx={{ pb: 2 }}>
      This example demonstrates comprehensive BarChart configuration including
      axis formatting, reference lines, thresholds, custom dimensions, and
      accessibility props.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/FullConfigBarChartExample.tsx"
    />
  </Box>
);
