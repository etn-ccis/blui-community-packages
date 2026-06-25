import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineChartWithThreshold1Example } from "./LineChartWithThreshold1Example";

const codeSnippet = `<LineChart
    type="standard"
    data={data}
    xAxisKey="name"
    lines={[
      { dataKey: "Legend 1", stroke: "#005EB8" },
      { dataKey: "Legend 2", stroke: "#A5B51C" },
      { dataKey: "Legend 3", stroke: "#E2721A" },
    ]}
    legendType="standard"
    tooltipType="multi"
    yAxisUnit="kW"
    horizontalUnderlayLine={true}
    underlayTextOne={'80%'}
    underlayTextTwo={'75%'}
/>`;

export const LineChartWithThreshold1 = (): JSX.Element => (
  <Box>
    <LineChartWithThreshold1Example />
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
