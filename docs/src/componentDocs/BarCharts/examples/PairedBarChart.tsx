import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { PairedBarChartExample } from "./PairedBarChartExample";

const codeSnippet = `<BarChart
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    size="large"
    bars={[
        { dataKey: "Battery", stackId: "a" },
        { dataKey: "EV Charger", stroke: dataVisLightPalette.citron, stackId: "b" },
    ]}
    barGap={4}
    tooltip
    legend
/>`;

export const PairedBarChart = (): JSX.Element => (
  <Box>
    <PairedBarChartExample />
    <Box sx={{ pb: 2 }}>
      In this version, it's crucial to highlight that each bar in the Bar Chart
      has a <b>unique stackId</b>. For instance, the Battery bar is assigned the
      stackId 'a', while the EV Charger bar is assigned the stackId 'b':
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="6-9" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/PairedBarChartExample.tsx"
    />
  </Box>
);
