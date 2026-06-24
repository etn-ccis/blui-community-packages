import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { MultiSeriesLineChartExample } from "./MultiSeriesLineChartExample";

const codeSnippet = `<LineChart
    data={data}
    lines={[
        { dataKey: "Legend 1", stroke: "#005EB8" },
        { dataKey: "Legend 2", stroke: "#A5B51C" },
        { dataKey: "Legend 3", stroke: "#E2721A" },
    ]}
    xAxisKey="name"
    legendType="standard"
    tooltipType="multi"
    yAxisUnit="kW"
    dots={true}
/>`;

export const MultiSeriesLineChart = (): JSX.Element => (
  <Box>
    <MultiSeriesLineChartExample />
    <Box sx={{ pb: 2 }}>
      In the Line Chart, it's essential to correctly specify the required props
      such as <b>xAxisKey</b> and <b>lines</b>. From our example dataset, the
      xAxisKey is set as 'name', and the lines prop (an array of objects) is
      defined accordingly.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="3,4,5" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/MultiSeriesLineChartExample.tsx"
    />
  </Box>
);
