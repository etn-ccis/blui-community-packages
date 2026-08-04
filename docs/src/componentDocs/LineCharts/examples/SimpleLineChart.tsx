import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { SimpleLineChartExample } from "./SimpleLineChartExample";
import SimpleLineChartDescription from "./SimpleLineChartDescription.mdx";

const codeSnippet = `<LineChart
    data={data}
    xAxisKey='name'
    lines={[
        { dataKey: 'Battery', stroke: '#0088f2' }, 
        { dataKey: 'EV Charger', stroke: '#f0cb2f' }
    ]}
    legendType="standard"
    yAxisUnit="W"
/>`;

export const SimpleLineChart = (): JSX.Element => (
  <Box>
    <SimpleLineChartExample />
    <SimpleLineChartDescription />
    <CodeBlock code={codeSnippet} language="jsx" dataLine="3-7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/SimpleLineChartExample.tsx"
    />
  </Box>
);
