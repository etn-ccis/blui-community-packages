import Box from "@mui/material/Box";
import Description from "@mui/icons-material/Description";
import {
  CalenderHeatmapChart,
  CalenderHeatmapChartProps,
} from "@blui-community/bl-charts-components";
import {
  CodeBlock,
  CodeBlockActionButtonRow,
  ExampleShowcase,
} from "../../../shared";

const codeSnippet = `<CalenderHeatmapChart
    data={[]}
    year={2026}
  legendCount={4}
    width={620}
    height={300}
    emptyStateProps={{
      icon: <Description />,
        title: "No daily readings",
        description: "Choose another year or connect a data source.",
    }}
/>`;

const emptyStateProps: NonNullable<
  CalenderHeatmapChartProps["emptyStateProps"]
> = {
  icon: <Description />,
  title: "No daily readings",
  description: "Choose another year or connect a data source.",
};

export const EmptyStateCalenderHeatmapExample = (): JSX.Element => (
  <Box>
    <ExampleShowcase sx={{ p: 0, overflowX: "auto" }}>
      <Box sx={{ width: 620, mx: "auto" }}>
        <CalenderHeatmapChart
          data={[]}
          year={2026}
          legendCount={4}
          width={620}
          height={300}
          emptyStateProps={emptyStateProps}
        />
      </Box>
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/CalenderHeatmap/examples/EmptyStateCalenderHeatmapExample.tsx"
    />
  </Box>
);
