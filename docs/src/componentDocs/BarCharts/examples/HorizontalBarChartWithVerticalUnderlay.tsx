import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { HorizontalBarChartWithVerticalUnderlayExample } from "./HorizontalBarChartWithVerticalUnderlayExample";

const codeSnippet = `<BarChart
      size="large"
      data={data}
      xAxisKey="name"
      yAxisUnit="W"
      orientation="horizontal"
      bars={[{ dataKey: "Battery" }]}
      underlay={
        <BarChartUnderlay orientation="vertical" thresholds={[2000, 3000]} />
      }
      tooltip
    />`;

export const HorizontalBarChartWithVerticalUnderlay = (): JSX.Element => (
  <Box>
    <HorizontalBarChartWithVerticalUnderlayExample />
    <Box sx={{ pb: 2 }}>
      This example uses <b>orientation</b>=<b>"horizontal"</b> on{" "}
      <b>BarChart</b>
      and <b>orientation</b>=<b>"vertical"</b> on <b>BarChartUnderlay</b>.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="8-11" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/HorizontalBarChartWithVerticalUnderlayExample.tsx"
    />
  </Box>
);
