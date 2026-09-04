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
    xAxisLabelFormatter={(day) => day.slice(0, 2)}
    legendStyle="gradient"
    gradientPosition="right"
    gradientBarWidth={8}
    gradientGap={40}
    valueRange={[0, 2000]}
    unit="kW"
    tooltipValueLabel="Power"
    valueFormatter={(value) => value.toLocaleString("en-US")}
/>`;

export const GradientLegendHeatmapExample = (): JSX.Element => (
  <Box>
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarColumnHeatmapChart
        data={barColumnHeatmapData}
        xAxisLabels={heatmapDays}
        yAxisLabels={heatmapHours}
        xAxisLabelFormatter={(day) => day.slice(0, 2)}
        legendStyle="gradient"
        gradientPosition="right"
        gradientBarWidth={8}
        gradientGap={40}
        valueRange={[0, 2000]}
        unit="kW"
        tooltipValueLabel="Power"
        valueFormatter={(value) => value.toLocaleString("en-US")}
      />
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarColumnHeatmap/examples/GradientLegendHeatmapExample.tsx"
    />
  </Box>
);
