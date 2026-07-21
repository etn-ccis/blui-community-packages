import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { SimpleLineBarChartExample } from "./SimpleLineBarChartExample";

const codeSnippet = `<LineBarComposedChart
    data={lineBarData}
    xAxisKey="name"
    bars={[
      { dataKey: "Consumption", unit: "kWh", fill: "#005EB8" }
    ]}
    lines={[
      { dataKey: "Temperature", unit: "℃", yAxisId: "right", stroke: "#E2721A" },
      { dataKey: "Humidity", unit: "%", yAxisId: "right2", stroke: "#00A651" }
    ]}
    yAxisUnit="kWh"
    showRightYAxis={true}
    tooltip={true}
    legend={true}
    size="large"
/>`;

export const SimpleLineBarChart = (): JSX.Element => (
  <Box>
    <SimpleLineBarChartExample />
    <CodeBlock code={codeSnippet} language="jsx" dataLine="4-11" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineBarCharts/examples/SimpleLineBarChartExample.tsx"
    />
  </Box>
);
