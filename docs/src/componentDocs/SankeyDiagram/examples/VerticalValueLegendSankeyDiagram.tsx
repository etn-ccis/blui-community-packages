import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { VerticalValueLegendSankeyDiagramExample } from "./VerticalValueLegendSankeyDiagramExample";

const codeSnippet = `<SankeyDiagram
    nodes={nodes}
    links={links}
    showLabels
    showNodeValuesBelowLabel
    primaryValueLabel="Energy"
    primaryValueUnit="kWh"
/>`;

export const VerticalValueLegendSankeyDiagram = (): JSX.Element => (
  <Box>
    <VerticalValueLegendSankeyDiagramExample />
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/SankeyDiagram/examples/VerticalValueLegendSankeyDiagramExample.tsx"
    />
  </Box>
);
