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
    bucketCount={6}
    thresholds={[300, 600, 900, 1200, 1600]}
    legendLabels={["Very high", "High", "Elevated", "Moderate", "Low", "Very low"]}
    valueRange={[0, 2000]}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const ThresholdHeatmapExample = (): JSX.Element => (
  <Box>
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarColumnHeatmapChart
        data={barColumnHeatmapData}
        xAxisLabels={heatmapDays}
        yAxisLabels={heatmapHours}
        xAxisLabelFormatter={(day) => day.charAt(0)}
        bucketCount={6}
        thresholds={[300, 600, 900, 1200, 1600]}
        legendLabels={["Very high", "High", "Elevated", "Moderate", "Low", "Very low"]}
        valueRange={[0, 2000]}
        unit="kW"
        tooltipValueLabel="Power"
      />
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarColumnHeatmap/examples/ThresholdHeatmapExample.tsx"
    />
  </Box>
);
