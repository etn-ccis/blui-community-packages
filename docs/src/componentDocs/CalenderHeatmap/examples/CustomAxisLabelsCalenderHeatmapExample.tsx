import Box from "@mui/material/Box";
import { CalenderHeatmapChart } from "@blui-community/bl-charts-components";
import {
  CodeBlock,
  CodeBlockActionButtonRow,
  ExampleShowcase,
} from "../../../shared";
import { calendarHeatmapData, calendarHeatmapYear } from "../data";

const reportingPeriods = Array.from(
  { length: 12 },
  (_, index) => `Period ${String(index + 1).padStart(2, "0")}`,
);
const operatingLanes = [
  "Lane A",
  "Lane B",
  "Lane C",
  "Lane D",
  "Lane E",
  "Lane F",
  "Lane G",
];

const codeSnippet = `<CalenderHeatmapChart
    data={calendarHeatmapData}
    year={2026}
    legendCount={4}
    xAxisLabelFormatter={(_label, index) => reportingPeriods[index]}
    yAxisLabelFormatter={(_label, index) => operatingLanes[index]}
    unit=" units"
    tooltipValueLabel="Output"
/>`;

export const CustomAxisLabelsCalenderHeatmapExample = (): JSX.Element => (
  <Box>
    <ExampleShowcase sx={{ p: 0, overflowX: "auto" }}>
      <Box sx={{ width: 1514 }}>
        <CalenderHeatmapChart
          data={calendarHeatmapData}
          year={calendarHeatmapYear}
          legendCount={4}
          xAxisLabelFormatter={(_label, index) => reportingPeriods[index]}
          yAxisLabelFormatter={(_label, index) => operatingLanes[index]}
          unit=" units"
          tooltipValueLabel="Output"
          width={1514}
        />
      </Box>
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/CalenderHeatmap/examples/CustomAxisLabelsCalenderHeatmapExample.tsx"
    />
  </Box>
);
