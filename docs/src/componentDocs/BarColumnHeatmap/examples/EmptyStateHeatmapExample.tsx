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
    emptyStateProps={{
        title: "No demand readings",
        description: "Select another date range to view heatmap data."
    }}
/>`;

export const EmptyStateHeatmapExample = (): JSX.Element => (
  <>
    <ExampleShowcase sx={{ justifyContent: "center" }}>
      <BarColumnHeatmapChart
        data={[]}
        width={620}
        height={300}
        tooltipValueLabel="Power"
        emptyStateProps={{
          title: "No demand readings",
          description: "Select another date range to view heatmap data."
        }}
      />
    </ExampleShowcase>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarColumnHeatmap/examples/EmptyStateHeatmapExample.tsx"
    />
  </>
);
