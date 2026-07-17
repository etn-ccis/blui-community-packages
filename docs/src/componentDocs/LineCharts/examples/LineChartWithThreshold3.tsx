import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineChartWithThreshold3Example } from "./LineChartWithThreshold3Example";

const codeSnippet = `<LineChart
  type="standard"
  data={powerData}
  xAxisKey="name"
  xAxisInterval={5}
  legendType="none"
  tooltipType="single"
  yAxisUnit="kW"
  lines={[{ dataKey: "Power", stroke: "#005EB8" }]}
  underlay={
    <ChartUnderlay orientation="horizontal" thresholds={[130, 195]} />
  }
/>`;

export const LineChartWithThreshold3 = (): JSX.Element => (
  <Box>
    <LineChartWithThreshold3Example />
    <CodeBlock code={codeSnippet} language="jsx" dataLine="9,10,11,12,13" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/LineChartWithThreshold2Example.tsx"
    />
  </Box>
);
