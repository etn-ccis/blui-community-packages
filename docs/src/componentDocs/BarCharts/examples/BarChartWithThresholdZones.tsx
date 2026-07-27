import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { BarChartWithThresholdZonesExample } from "./BarChartWithThresholdZonesExample";

const codeSnippet = `<BarChart
    size="large"
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    bars={[{ dataKey: "Battery" }]}
    underlay={
      <BarChartUnderlay
        orientation="horizontal"
        thresholds={[2000, 3000]}
        lowerIcon={<CheckCircleIcon fontSize="small" />}
        middleIcon={<WarningIcon fontSize="small" />}
        upperIcon={<NotificationImportantIcon fontSize="small" />}
      />
    }
    tooltip
    legend
/>`;

export const BarChartWithThresholdZones = (): JSX.Element => (
  <Box>
    <BarChartWithThresholdZonesExample />
    <Box sx={{ pb: 2 }}>
      This example uses <b>BarChartUnderlay</b>, a BarChart-specific underlay
      API that maps threshold bands correctly across chart orientations.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="7-14" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/BarChartWithThresholdZonesExample.tsx"
    />
  </Box>
);
