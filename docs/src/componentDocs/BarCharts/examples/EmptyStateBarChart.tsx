import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { EmptyStateBarChartExample } from "./EmptyStateBarChartExample";

const codeSnippet = `<BarChart
    data={[]}
    xAxisKey="name"
    yAxisUnit="W"
    size="large"
    bars={[{ dataKey: "Battery" }]}
    emptyStateContent={
      <Box sx={{ p: 4, textAlign: "center", bgcolor: "action.hover", borderRadius: 1 }}>
        <Typography variant="h6" color="text.secondary">
          No Data Available
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Data will appear here once available
        </Typography>
      </Box>
    }
/>`;

export const EmptyStateBarChart = (): JSX.Element => (
  <Box>
    <EmptyStateBarChartExample />
    <Box sx={{ pb: 2 }}>
      When the chart has no data to display, you can provide custom content
      using the <b>emptyStateContent</b> prop. This allows you to show a
      meaningful message or placeholder instead of an empty chart area.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="5-14" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/EmptyStateBarChartExample.tsx"
    />
  </Box>
);
