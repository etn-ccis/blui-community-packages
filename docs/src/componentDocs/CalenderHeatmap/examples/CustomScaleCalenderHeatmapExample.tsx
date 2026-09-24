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
    legendBoundaries={[600, 1400]}
    legendLabels={["High demand", "Typical demand", "Low demand"]}
    color="#00998F"
    cornerRadius={4}
    columnGap={8}
    cellGap={4}
    unit="kW"
    tooltipValueLabel="Power"
/>`;

export const CustomScaleCalenderHeatmapExample = (): JSX.Element => (
  <Box>
    <ExampleShowcase sx={{ p: 0, overflowX: "auto" }}>
      <Box sx={{ width: 1514 }}>
        <CalenderHeatmapChart
          data={calendarHeatmapData}
          year={calendarHeatmapYear}
          legendBoundaries={[600, 1400]}
          legendLabels={["High demand", "Typical demand", "Low demand"]}
          color="#00998F"
          cornerRadius={4}
          columnGap={8}
          cellGap={4}
          unit="kW"
          tooltipValueLabel="Power"
          width={1514}
        />
      </Box>
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/CalenderHeatmap/examples/CustomScaleCalenderHeatmapExample.tsx"
    />
  </Box>
);
