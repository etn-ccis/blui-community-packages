import Box from "@mui/material/Box";
import GlobalStyles from "@mui/material/GlobalStyles";
import { BarColumnHeatmapChart } from "@blui-community/bl-charts-components";
import {
  CodeBlock,
  CodeBlockActionButtonRow,
  ExampleShowcase,
} from "../../../shared";
import { barColumnHeatmapData } from "../data";

const codeSnippet = `<GlobalStyles
    styles={{
        ".compact-heatmap": { maxWidth: 760, margin: "0 auto" },
        ".compact-heatmap-canvas": { borderBottom: "1px solid rgba(66, 78, 84, 0.12)" },
    }}
/>
<BarColumnHeatmapChart
    data={barColumnHeatmapData}
    width="100%"
    height={342}
    tooltip={false}
    legendBoundaries={[200, 600, 1000]}
    ariaLabel="Weekly demand heatmap without interactive tooltips"
    classes={{
        root: "compact-heatmap",
        chartContainer: "compact-heatmap-canvas",
    }}
/>`;

export const ResponsiveHeatmapExample = (): JSX.Element => (
  <Box>
    <GlobalStyles
      styles={{
        ".compact-heatmap": { maxWidth: 760, margin: "0 auto" },
        ".compact-heatmap-canvas": {
          borderBottom: "1px solid rgba(66, 78, 84, 0.12)",
        },
      }}
    />
    <ExampleShowcase>
      <BarColumnHeatmapChart
        data={barColumnHeatmapData}
        width="100%"
        height={342}
        tooltip={false}
        legendBoundaries={[200, 600, 1000]}
        ariaLabel="Weekly demand heatmap without interactive tooltips"
        classes={{
          root: "compact-heatmap",
          chartContainer: "compact-heatmap-canvas",
        }}
      />
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarColumnHeatmap/examples/ResponsiveHeatmapExample.tsx"
    />
  </Box>
);
