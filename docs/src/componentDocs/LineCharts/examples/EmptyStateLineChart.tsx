import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { EmptyStateLineChartExample } from "./EmptyStateLineChartExample";

const codeSnippet = `<LineChart
  type="standard"
  data={[]}
  xAxisKey="name"
  yAxisUnit="kW"
  lines={[
    { dataKey: "Legend 1" },
    { dataKey: "Legend 2" },
    { dataKey: "Legend 3" },
  ]}
  emptyStateProps={{
      title: "No Data Available",
      description: "There is no data to display for this chart.",
      icon: <ShowChartIcon fontSize='large' />,
    }}
/>`;

export const EmptyStateLineChart = (): JSX.Element => (
  <Box>
    <EmptyStateLineChartExample />
    <CodeBlock code={codeSnippet} language="jsx" dataLine="3" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/EmptyStateLineChartExample.tsx"
    />
  </Box>
);
