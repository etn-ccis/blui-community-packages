import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { HorizontalUnderlayLineChartExample } from "./HorizontalUnderlayLineChartExample";
import HorizontalUnderlayLineChartDescription from "./HorizontalUnderlayLineChartDescription.mdx";

const codeSnippet = `<LineChart
    data={data}
    lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
    ]}
    xAxisKey="name"
    underlays="horizontal"
    thresholdOne={7000}
    thresholdTwo={8500}
    underlayLine={true}
    legendType="standard"
    yAxisUnit="W"
    dots={true}
/>`;

export const HorizontalUnderlayLineChart = (): JSX.Element => (
  <Box>
    <HorizontalUnderlayLineChartExample />
    <HorizontalUnderlayLineChartDescription />
    <CodeBlock code={codeSnippet} language="jsx" dataLine="1,3-4" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/HorizontalUnderlayLineChartExample.tsx"
    />
  </Box>
);
