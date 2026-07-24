import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { NegativeBarChartExample } from "./NegativeBarChartExample";
import NegativeBarChartDescription from "./NegativeBarChartDescription.mdx";

const codeSnippet = `const data = [
  { name: "Mon", "EV Charger": -900 },
  { name: "Tue", "EV Charger": -1200 },
  { name: "Wed", "EV Charger": -800 },
  { name: "Thu", "EV Charger": -1500 },
  { name: "Fri", "EV Charger": -1100 },
  { name: "Sat", "EV Charger": -700 },
  { name: "Sun", "EV Charger": -1000 },
];

<BarChart
  data={data}
  xAxisKey="name"
  yAxisUnit="W"
  size="large"
  bars={[
    { dataKey: "EV Charger", label: "EV Charger (Negative)" },
  ]}
  tooltip
/>`;

export const NegativeBarChart = (): JSX.Element => (
  <Box>
    <NegativeBarChartExample />
    <NegativeBarChartDescription />
    <CodeBlock code={codeSnippet} language="jsx" dataLine="1-20" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/NegativeBarChartExample.tsx"
    />
  </Box>
);
