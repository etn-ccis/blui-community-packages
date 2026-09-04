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

const shortDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const shortDayData = barColumnHeatmapData.map((point) => ({
  ...point,
  x: shortDays[heatmapDays.indexOf(String(point.x))],
}));

const codeSnippet = `const shortDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const shortDayData = barColumnHeatmapData.map((point) => ({
    ...point,
    x: shortDays[heatmapDays.indexOf(String(point.x))],
}));

<BarColumnHeatmapChart
    data={shortDayData}
    xAxisLabels={shortDays}
    yAxisLabels={heatmapHours}
    xAxisTooltipLabels={heatmapDays.map((day) => day.substring(0, 3))}
    xAxisLabelFormatter={(label) => label.toUpperCase()}
    yAxisLabelFormatter={(label) => label.replace(" ", "_")}
    unit="$"
    unitPrefix
    valueFormatter={(value) => Math.round(value).toLocaleString("en-US")}
    valueRange={[0, 2000]}
    thresholds={[500, 1000, 1500]}
    tooltipValueLabel="Energy cost"
/>`;

export const AxisFormattingHeatmapExample = (): JSX.Element => (
  <Box>
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarColumnHeatmapChart
        data={shortDayData}
        xAxisLabels={shortDays}
        yAxisLabels={heatmapHours}
        xAxisTooltipLabels={heatmapDays.map((day) => day.substring(0, 3))}
        xAxisLabelFormatter={(label) => label.toUpperCase()}
        yAxisLabelFormatter={(label) => label.replace(" ", "_")}
        unit="$"
        unitPrefix
        valueFormatter={(value) =>
          Math.round(value).toLocaleString("en-US")
        }
        valueRange={[0, 2000]}
        thresholds={[500, 1000, 1500]}
        tooltipValueLabel="Energy cost"
      />
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarColumnHeatmap/examples/AxisFormattingHeatmapExample.tsx"
    />
  </Box>
);
