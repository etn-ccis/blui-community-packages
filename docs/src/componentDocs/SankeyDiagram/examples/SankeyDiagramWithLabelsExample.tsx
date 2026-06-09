import React from "react";
import { ExampleShowcase } from "../../../shared";
import { SankeyDiagram } from "@blui-community/bl-charts-components";
import { sankeyNodes, sankeyLinks } from "../../data/SankeyDiagramData";

export const SankeyDiagramWithLabelsExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <SankeyDiagram
      nodes={sankeyNodes}
      links={sankeyLinks}
      showLabels
      primaryValueLabel="Energy"
      primaryValueUnit="kWh"
      secondaryValueLabel="CO₂ Footprint"
      secondaryValueUnit="kg CO₂e"
    />
  </ExampleShowcase>
);
