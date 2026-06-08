import React from "react";
import { ExampleShowcase } from "../../../shared";
import { SankeyDiagram } from "@blui-community/bl-charts-components";
import {
  simpleSankeyNodes,
  simpleSankeyLinks,
} from "../../data/SankeyDiagramData";

// One color per level (column). Index 0 = Level 1, index 1 = Level 2, etc.
const levelColors = [
  "#7B2D8B", // Level 1 — Energy Sources  (purple)
  "#C0392B", // Level 2 — Plant Total      (red)
  "#1A7A6E", // Level 3 — Areas            (dark teal)
  "#D4770A", // Level 4 — Sub-areas        (burnt orange)
  "#376890", // Level 5 — Sub-units        (steel blue)
];

export const CustomColorSankeyDiagramExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <SankeyDiagram
      nodes={simpleSankeyNodes}
      links={simpleSankeyLinks}
      levelColors={levelColors}
      showLabels
      height={480}
      width={860}
      primaryValueLabel="Energy"
      primaryValueUnit="kWh"
    />
  </ExampleShowcase>
);
