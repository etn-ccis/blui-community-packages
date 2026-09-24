import Box from "@mui/material/Box";
import GlobalStyles from "@mui/material/GlobalStyles";
import { CalenderHeatmapChart } from "@blui-community/bl-charts-components";
import {
  CodeBlock,
  CodeBlockActionButtonRow,
  ExampleShowcase,
} from "../../../shared";
import { calendarHeatmapData, calendarHeatmapYear } from "../data";

const codeSnippet = `<GlobalStyles
    styles={{
        ".responsive-calendar-heatmap": { maxWidth: 1100, margin: "0 auto" },
        ".responsive-calendar-canvas": { borderBottom: "1px solid rgba(66, 78, 84, 0.12)" },
    }}
/>
<CalenderHeatmapChart
    data={calendarHeatmapData}
    year={2026}
    width="100%"
    height={260}
    tooltip={false}
    legendCount={4}
    ariaLabel="Annual demand heatmap without interactive tooltips"
    classes={{
        root: "responsive-calendar-heatmap",
        chartContainer: "responsive-calendar-canvas",
    }}
/>`;

export const ResponsiveCalenderHeatmapExample = (): JSX.Element => (
  <Box>
    <GlobalStyles
      styles={{
        ".responsive-calendar-heatmap": {
          maxWidth: 1100,
          margin: "0 auto",
        },
        ".responsive-calendar-canvas": {
          borderBottom: "1px solid rgba(66, 78, 84, 0.12)",
        },
      }}
    />
    <ExampleShowcase sx={{ p: 0, overflowX: "auto" }}>
      <CalenderHeatmapChart
        data={calendarHeatmapData}
        year={calendarHeatmapYear}
        width="100%"
        height={260}
        tooltip={false}
        legendCount={4}
        ariaLabel="Annual demand heatmap without interactive tooltips"
        classes={{
          root: "responsive-calendar-heatmap",
          chartContainer: "responsive-calendar-canvas",
        }}
      />
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/CalenderHeatmap/examples/ResponsiveCalenderHeatmapExample.tsx"
    />
  </Box>
);
