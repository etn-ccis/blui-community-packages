import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { BarChartWithThresholdZonesExample } from "./BarChartWithThresholdZonesExample";

const codeSnippet = `<BarChart
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    size="large"
    bars={[{ dataKey: "Battery" }]}
  underlay={
    <ChartUnderlay
      orientation="horizontal"
      thresholds={[2000, 3000]}
      lowerIcon={<CheckCircleIcon fontSize="small" />}
      middleIcon={<WarningIcon fontSize="small" />}
      upperIcon={<NotificationImportantIcon fontSize="small" />}
    />
  }
    tooltip
    legend
/>`;

export const BarChartWithThresholdZones = (): JSX.Element => (
  <Box>
    <BarChartWithThresholdZonesExample />
    <Box sx={{ pb: 2 }}>
      The Bar Chart supports a shared <b>underlay</b> configuration (same shape
      as Line Chart) to define threshold bands. Use <b>ChartUnderlay</b> with
      two <b>thresholds</b> and optional <b>lowerIcon</b>, <b>middleIcon</b>,
      and <b>upperIcon</b> to annotate safe, warning, and critical regions.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="7-15" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/BarChartWithThresholdZonesExample.tsx"
    />
  </Box>
);
