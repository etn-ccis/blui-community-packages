import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { SimpleLineChartExample } from "./SimpleLineChartExample";

const codeSnippet = `<SimpleLineChart
    data={data}
    xAxisKey='name'
    lines={[
        { dataKey: 'Battery', stroke: '#0088f2' }, 
        { dataKey: 'EV Charger', stroke: '#f0cb2f' }
    ]}
    legend={true}
    legendType="standard"
    yAxisUnit="W"
/>`;

export const SimpleLineChart = (): JSX.Element => (
  <Box>
    <SimpleLineChartExample />
    <Box sx={{ pb: 2 }}>
      In the Simple Line Chart, it's essential to correctly specify the required
      props such as <b>xAxisKey</b> and <b>lines</b>. From our example dataset,
      the xAxisKey is set as 'name', and the lines prop (an array of objects) is
      defined accordingly.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="3-7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/chartCode/SimpleLineChart.jsx"
    />
  </Box>
);
