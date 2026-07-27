import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { HorizontalBarChartWithVerticalChartOrientationUnderlayExample } from "./HorizontalBarChartWithVerticalChartOrientationUnderlayExample";

const codeSnippet = `<BarChart
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    orientation="horizontal"
    bars={[{ dataKey: "Battery" }]}
    underlay={
      <BarChartUnderlay
        chartOrientation="vertical"
        orientation="vertical"
        thresholds={[2000, 3000]}
        lowerIcon={<NightlightRoundIcon />}
        middleIcon={<WbSunnyIcon />}
        upperIcon={<NightlightRoundIcon />}
      />
    }
    tooltip
    legend
/>`;

export const HorizontalBarChartWithVerticalChartOrientationUnderlay = (): JSX.Element => (
  <Box>
    <HorizontalBarChartWithVerticalChartOrientationUnderlayExample />
    <Box sx={{ pb: 2 }}>
      This example uses a <b>horizontal</b> Bar Chart and explicitly sets
      <b> chartOrientation</b> to <b>vertical</b> on <b>BarChartUnderlay</b>.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="8-15" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/HorizontalBarChartWithVerticalChartOrientationUnderlayExample.tsx"
    />
  </Box>
);
