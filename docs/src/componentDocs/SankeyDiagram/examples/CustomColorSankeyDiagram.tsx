import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { CustomColorSankeyDiagramExample } from "./CustomColorSankeyDiagramExample";

const codeSnippet = `// One color per level — index 0 = Level 1, index 1 = Level 2, …
const levelColors = [
    "#7B2D8B", // Level 1 — Energy Sources
    "#C0392B", // Level 2 — Plant Total
    "#1A7A6E", // Level 3 — Areas
    "#D4770A", // Level 4 — Sub-areas
    "#376890", // Level 5 — Sub-units
];

<SankeyDiagram
    nodes={simpleSankeyNodes}
    links={simpleSankeyLinks}
    levelColors={levelColors}
    showLabels
    height={480}
    width={860}
    primaryValueLabel="Energy"
    primaryValueUnit="kWh"
/>`;

export const CustomColorSankeyDiagram = (): JSX.Element => (
  <Box>
    <CustomColorSankeyDiagramExample />
    <Box sx={{ pb: 2 }}>
      The <b>levelColors</b> prop accepts an array of color strings where the
      index maps directly to the level (column) number — index <code>0</code>{" "}
      = Level 1, index <code>1</code> = Level 2, and so on. Every node in that
      level is painted with the corresponding color. A per-node <code>color</code>{" "}
      prop always takes precedence over <b>levelColors</b>, so individual nodes
      can still be overridden independently.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="2-8" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/SankeyDiagram/examples/CustomColorSankeyDiagramExample.tsx"
    />
  </Box>
);
