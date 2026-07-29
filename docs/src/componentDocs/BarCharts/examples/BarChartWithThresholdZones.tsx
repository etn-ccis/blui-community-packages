import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { BarChartWithThresholdZonesExample } from "./BarChartWithThresholdZonesExample";

const codeSnippet = `<BarChart
    size="large"
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    bars={[{ dataKey: "Battery" }]}
    threshold={3000}
    tooltip
/>`;

export const BarChartWithThresholdZones = (): JSX.Element => (
  <Box>
    <BarChartWithThresholdZonesExample />
    <Box sx={{ pb: 2 }}>
      This example uses the BarChart <b>threshold</b> prop to highlight values
      at or above the configured level.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/BarChartWithThresholdZonesExample.tsx"
    />
  </Box>
);
