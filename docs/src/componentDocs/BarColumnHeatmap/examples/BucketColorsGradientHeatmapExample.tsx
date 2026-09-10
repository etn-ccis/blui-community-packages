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
    legendStyle="gradient"
    bucketColors={[
      '#C2130E',
      { opacity: 0.75 },
      { color: '#F0CB2F', opacity: 0.65 },
      null,
    ]}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const BucketColorsGradientHeatmapExample = (): JSX.Element => (
  <Box>
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarColumnHeatmapChart
        data={barColumnHeatmapData}
        xAxisLabels={heatmapDays}
        yAxisLabels={heatmapHours}
        xAxisLabelFormatter={(day) => day.charAt(0)}
        legendStyle="gradient"
        bucketCount={4}
        bucketColors={[
          "#C2130E",
          { opacity: 0.75 },
          { color: "#F0CB2F", opacity: 0.65 },
          null,
        ]}
        unit="kW"
        tooltipValueLabel="Power"
      />
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarColumnHeatmap/examples/BucketColorsGradientHeatmapExample.tsx"
    />
  </Box>
);
