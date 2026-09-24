import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { EmptyStateGaugeChartExample } from "./EmptyStateGaugeChartExample";

const codeSnippet = `<GaugeChart
    value={NaN}
    max={115000}
    unit="kW"
/>`;

export const EmptyStateGaugeChart = (): JSX.Element => (
  <Box>
    <EmptyStateGaugeChartExample />
    <CodeBlock code={codeSnippet} language="jsx" dataLine="5-14" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/EmptyStateGaugeChartExample.tsx"
    />
  </Box>
);
