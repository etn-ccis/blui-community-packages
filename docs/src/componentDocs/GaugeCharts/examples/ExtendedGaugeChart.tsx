import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { ExtendedGaugeExample } from "./ExtendedGaugeChartExample";

const codeSnippet = `<GaugeChart
    value={83452}
    max={115000}
    unit="kW"
    color="#005EB8"
    startAngle={200}
  />`;

export const ExtendedGaugeChart = (): JSX.Element => (
  <Box>
    <ExtendedGaugeExample />
    <CodeBlock code={codeSnippet} language="jsx" dataLine="6" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/ExtendedGaugeChartExample.tsx"
    />
  </Box>
);
