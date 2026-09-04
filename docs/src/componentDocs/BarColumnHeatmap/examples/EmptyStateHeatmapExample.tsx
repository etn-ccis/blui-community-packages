import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { BarColumnHeatmapChart } from "@blui-community/bl-charts-components";
import {
  CodeBlock,
  CodeBlockActionButtonRow,
  ExampleShowcase,
} from "../../../shared";

const codeSnippet = `<BarColumnHeatmapChart
    data={[]}
    width={620}
    height={300}
    tooltipValueLabel="Power"
    emptyStateContent={
        <Box sx={{ textAlign: "center" }}>
            <Typography variant="subtitle1">No demand readings</Typography>
            <Typography variant="body2" color="text.secondary">
                Select another date range to view heatmap data.
            </Typography>
        </Box>
    }
/>`;

export const EmptyStateHeatmapExample = (): JSX.Element => (
  <Box>
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarColumnHeatmapChart
        data={[]}
        width={620}
        height={300}
        tooltipValueLabel="Power"
        emptyStateContent={
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="subtitle1">No demand readings</Typography>
            <Typography variant="body2" color="text.secondary">
              Select another date range to view heatmap data.
            </Typography>
          </Box>
        }
      />
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarColumnHeatmap/examples/EmptyStateHeatmapExample.tsx"
    />
  </Box>
);
