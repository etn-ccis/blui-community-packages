import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { VerticalBarChartWithVerticalUnderlayExample } from "./VerticalBarChartWithVerticalUnderlayExample";

const codeSnippet = `<BarChart
      size="large"
      data={data}
      xAxisKey="name"
      yAxisUnit="W"
      orientation="vertical"
      bars={[{ dataKey: "Battery" }]}
      underlay={
        <BarChartUnderlay orientation="vertical" thresholds={["Tue", "Thu"]} />
      }
      tooltip
    />`;

export const VerticalBarChartWithVerticalUnderlay = (): JSX.Element => (
  <Box>
    <VerticalBarChartWithVerticalUnderlayExample />
    <CodeBlock code={codeSnippet} language="jsx" dataLine="8" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/VerticalBarChartWithVerticalUnderlayExample.tsx"
    />
  </Box>
);
