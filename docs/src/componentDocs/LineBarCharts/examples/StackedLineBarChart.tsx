import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { StackedLineBarChartExample } from "./StackedLineBarChartExample";

const codeSnippet = `<LineBarChart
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

export const StackedLineBarChart = (): JSX.Element => (
  <Box>
    <StackedLineBarChartExample />
    <Box sx={{ pb: 2 }}>
      Use the <b>stackId</b> prop on bar series to stack them on top of each
      other. Bars with the same <code>stackId</code> will be combined into a
      single stacked bar. Each bar and line can have its own <b>unit</b> that
      displays in tooltips, enabling multi-unit visualization.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="5-7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineBarCharts/examples/StackedLineBarChartExample.tsx"
    />
  </Box>
);
