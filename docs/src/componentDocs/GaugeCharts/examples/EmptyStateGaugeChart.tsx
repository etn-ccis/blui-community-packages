import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { EmptyStateGaugeChartExample } from "./EmptyStateGaugeChartExample";

const codeSnippet = `<GaugeChart
    value={NaN}
    max={115000}
    unit="kW"
    emptyStateContent={
        <Box sx={{ p: 4, textAlign: 'center', bgcolor: 'action.hover', borderRadius: 1 }}>
            <Typography variant="h6" color="text.secondary">
                No Data Available
            </Typography>
            <Typography variant="body2" color="text.secondary">
                Data will appear here once available
            </Typography>
        </Box>
    }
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
