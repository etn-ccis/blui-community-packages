import Box from "@mui/material/Box";
import { CalenderHeatmapChart } from "@blui-community/bl-charts-components";
import {
  CodeBlock,
  CodeBlockActionButtonRow,
  ExampleShowcase,
} from "../../../shared";
import { calendarHeatmapData, calendarHeatmapYear } from "../data";

const codeSnippet = `<CalenderHeatmapChart
    data={calendarHeatmapData}
    year={2026}
    legendStyle="gradient"
    valueRange={[0, 2000]}
    gradientPosition="right"
    gradientBarWidth={8}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const GradientCalenderHeatmapExample = (): JSX.Element => (
  <Box>
    <ExampleShowcase sx={{ p: 0, overflowX: "auto" }}>
      <Box sx={{ width: 1514 }}>
        <CalenderHeatmapChart
          data={calendarHeatmapData}
          year={calendarHeatmapYear}
          legendStyle="gradient"
          valueRange={[0, 2000]}
          gradientPosition="right"
          gradientBarWidth={8}
          unit="kW"
          tooltipValueLabel="Power"
          width={1514}
        />
      </Box>
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/CalenderHeatmap/examples/GradientCalenderHeatmapExample.tsx"
    />
  </Box>
);
