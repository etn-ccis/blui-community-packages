import Box from "@mui/material/Box";
import { BarColumnHeatmapChart } from "@blui-community/bl-charts-components";
import {
  CodeBlock,
  CodeBlockActionButtonRow,
  ExampleShowcase,
} from "../../../shared";
import {
  barColumnHeatmapData,
  heatmapDays,
  heatmapHours,
} from "../data";

const codeSnippet = `<BarColumnHeatmapChart
    data={barColumnHeatmapData}
    xAxisLabels={heatmapDays}
    yAxisLabels={heatmapHours}
    xAxisLabelFormatter={(day) => day.charAt(0)}
    bucketCount={3}
    thresholds={[600, 1400]}
    legendLabels={["High demand", "Typical demand", "Low demand"]}
    color="#00998F"
    cornerRadius={4}
    columnGap={16}
    cellGap={8}
    valueRange={[0, 2000]}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const CustomScaleHeatmapExample = (): JSX.Element => (
  <Box>
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarColumnHeatmapChart
        data={barColumnHeatmapData}
        xAxisLabels={heatmapDays}
        yAxisLabels={heatmapHours}
        xAxisLabelFormatter={(day) => day.charAt(0)}
        bucketCount={3}
        thresholds={[600, 1400]}
        legendLabels={["High demand", "Typical demand", "Low demand"]}
        color="#00998F"
        cornerRadius={4}
        columnGap={16}
        cellGap={8}
        valueRange={[0, 2000]}
        unit="kW"
        tooltipValueLabel="Power"
      />
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarColumnHeatmap/examples/CustomScaleHeatmapExample.tsx"
    />
  </Box>
);
