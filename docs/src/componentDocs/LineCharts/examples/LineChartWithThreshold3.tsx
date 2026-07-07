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
    <Box sx={{ pb: 2 }}>
      This variant plots a single time-series line over a banded background that
      highlights when the measured power enters warning and critical ranges. The{" "}
      <b>underlay</b> prop renders a <b>ChartUnderlay</b> with <b>horizontal</b>{" "}
      orientation and <b>thresholds</b> at <b>130</b> and <b>195</b>, shading
      the regions between those limits. A <b>single</b> tooltip reports the
      hovered value, <b>legendType</b> is set to <b>none</b> since there is one
      series, and <b>xAxisInterval</b> thins the category labels for a cleaner
      axis.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="9,10,11,12,13" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/LineChartWithThreshold2Example.tsx"
    />
  </Box>
);
