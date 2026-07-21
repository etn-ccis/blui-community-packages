import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { StackedLineBarComposedChartExample } from "./StackedLineBarComposedChartExample";

const codeSnippet = `<LineBarComposedChart
    data={data}
    xAxisKey="name"
    bars={[
      { dataKey: "Legend1", fill: dataVisLightPalette.primaryBlue, stackId: "stack1", unit: "kWh" },
      { dataKey: "Legend2", fill: dataVisLightPalette.citron, stackId: "stack1", unit: "kWh" },
    ]}
    lines={[{ dataKey: "Legend3", stroke: dataVisLightPalette.sunset, unit: "W" }]}
    yAxisUnit="kWh"
    yAxisRightUnit="W"
    tooltip={true}
    legend={true}
    legendType="circle"
    size="large"
/>`;

export const StackedLineBarComposedChart = (): JSX.Element => (
  <Box>
    <StackedLineBarComposedChartExample />
    <CodeBlock code={codeSnippet} language="jsx" dataLine="5-7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineBarCharts/examples/StackedLineBarChartExample.tsx"
    />
  </Box>
);
