import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { BarChartWithUnderlayExample } from "./BarChartWithUnderlayExample";

const codeSnippet = `<BarChart
    size="large"
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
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

export const BarChartWithUnderlay = (): JSX.Element => (
  <Box>
    <BarChartWithUnderlayExample />
    <Box sx={{ pb: 2 }}>
      The Bar Chart supports a shared <b>underlay</b> configuration (same shape
      as Line Chart) to define threshold bands. Use <b>ChartUnderlay</b> with
      two <b>thresholds</b> and optional <b>lowerIcon</b>, <b>middleIcon</b>,
      and <b>upperIcon</b> to annotate safe, warning, and critical regions.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="7-15" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/BarChartWithUnderlayExample.tsx"
    />
  </Box>
);
