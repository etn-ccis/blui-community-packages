import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { SankeyDiagramWithLabelsExample } from "./SankeyDiagramWithLabelsExample";

const codeSnippet = `import { sankeyNodes, sankeyLinks } from './data/SankeyDiagramData';

<SankeyDiagram
    nodes={sankeyNodes}
    links={sankeyLinks}
    showLabels
    primaryValueLabel="Energy"
    primaryValueUnit="kWh"
    secondaryValueLabel="CO₂ Footprint"
    secondaryValueUnit="kg CO₂e"
/>`;

export const SankeyDiagramWithLabels = (): JSX.Element => (
  <Box>
    <SankeyDiagramWithLabelsExample />
    <Box sx={{ pb: 2 }}>
      Set <b>showLabels</b> to <code>true</code> to display the node{" "}
      <code>label</code> (or <code>id</code> when no label is provided) next to
      each node rectangle. Labels appear to the right of the node and are
      rendered as SVG text using the active MUI theme color, so they
      automatically adapt to light and dark mode.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="4" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/SankeyDiagram/examples/SankeyDiagramWithLabelsExample.tsx"
    />
  </Box>
);
