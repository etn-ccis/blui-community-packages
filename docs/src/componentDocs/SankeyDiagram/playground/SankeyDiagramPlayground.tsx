import React from "react";
import Box from "@mui/material/Box";
import {
  InputConfig,
  PreviewComponent,
  CodeSnippetFunction,
  getPropsToString,
  getPropsMapping,
  Playground,
} from "@brightlayer-ui/react-doc-components";
import { removeEmptyProps } from "../../../utils";
import { SankeyDiagram } from "@blui-community/bl-charts-components";
import { sankeyNodes, sankeyLinks } from "../../data/SankeyDiagramData";

const inputConfig: InputConfig = [
  {
    id: "showLabels",
    type: "boolean",
    initialValue: true,
    typeLabel: "boolean",
    description: "Display text labels next to each node",
    required: false,
    defaultValue: true,
    category: "Optional Props",
  },
  {
    id: "showNodeValuesBelowLabel",
    type: "boolean",
    initialValue: false,
    typeLabel: "boolean",
    description: "Display each node's primary value below its label",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "tooltip",
    type: "boolean",
    initialValue: true,
    typeLabel: "boolean",
    description: "Enable the hover tooltip",
    required: false,
    defaultValue: true,
    category: "Optional Props",
  },
  {
    id: "height",
    type: "number",
    typeLabel: "number",
    description: "Height of the diagram in pixels",
    required: false,
    minValue: 200,
    maxValue: 800,
    valueStep: 20,
    initialValue: 520,
    defaultValue: 520,
    category: "Optional Props",
  },
  {
    id: "width",
    type: "number",
    typeLabel: "number",
    description: "Max width of the diagram in pixels",
    required: false,
    minValue: 300,
    maxValue: 1200,
    valueStep: 40,
    initialValue: 960,
    defaultValue: 960,
    category: "Optional Props",
  },
  {
    id: "linkOpacity",
    type: "number",
    typeLabel: "number",
    description: "Fill opacity of the flow band paths (0–1)",
    required: false,
    minValue: 0.1,
    maxValue: 1,
    valueStep: 0.1,
    initialValue: 0.15,
    defaultValue: 0.15,
    category: "Optional Props",
  },
  {
    id: "nodeWidth",
    type: "number",
    typeLabel: "number",
    description: "Width of each node rectangle in pixels",
    required: false,
    minValue: 8,
    maxValue: 40,
    valueStep: 4,
    initialValue: 24,
    defaultValue: 24,
    category: "Optional Props",
  },
  {
    id: "nodePadding",
    type: "number",
    typeLabel: "number",
    description: "Vertical gap between nodes in the same column (px)",
    required: false,
    minValue: 4,
    maxValue: 40,
    valueStep: 4,
    initialValue: 20,
    defaultValue: 20,
    category: "Optional Props",
  },
  {
    id: "primaryValueLabel",
    type: "string",
    typeLabel: "string",
    description: "Label for the primary value in the tooltip",
    required: false,
    initialValue: "Energy",
    defaultValue: "Energy",
    category: "Tooltip Props",
  },
  {
    id: "primaryValueUnit",
    type: "string",
    typeLabel: "string",
    description: "Unit appended to the primary value",
    required: false,
    initialValue: "kWh",
    defaultValue: "kWh",
    category: "Tooltip Props",
  },
  {
    id: "secondaryValueLabel",
    type: "string",
    typeLabel: "string",
    description: "Label for the secondary value (hidden when empty)",
    required: false,
    initialValue: "CO\u2082 Footprint",
    defaultValue: "",
    category: "Tooltip Props",
  },
  {
    id: "secondaryValueUnit",
    type: "string",
    typeLabel: "string",
    description: "Unit appended to the secondary value",
    required: false,
    initialValue: "kg CO\u2082e",
    defaultValue: "",
    category: "Tooltip Props",
  },
];

const SankeyDiagramPreview: PreviewComponent = ({ data }) => {
  const {
    showLabels,
    showNodeValuesBelowLabel,
    tooltip,
    height,
    width,
    linkOpacity,
    nodeWidth,
    nodePadding,
    primaryValueLabel,
    primaryValueUnit,
    secondaryValueLabel,
    secondaryValueUnit,
    ...rest
  } = data;
  return (
    <Box sx={{ alignItems: "center", ml: 4, mt: 2 }}>
      <SankeyDiagram
        nodes={sankeyNodes}
        links={sankeyLinks}
        showLabels={showLabels}
        showNodeValuesBelowLabel={showNodeValuesBelowLabel}
        tooltip={tooltip}
        height={height}
        width={width}
        linkOpacity={linkOpacity}
        nodeWidth={nodeWidth}
        nodePadding={nodePadding}
        primaryValueLabel={primaryValueLabel}
        primaryValueUnit={primaryValueUnit}
        secondaryValueLabel={secondaryValueLabel}
        secondaryValueUnit={secondaryValueUnit}
        {...removeEmptyProps(rest)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) =>
  `import { sankeyNodes, sankeyLinks } from './data/SankeyDiagramData';

<SankeyDiagram
    nodes={sankeyNodes}
    links={sankeyLinks}
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: "\n\t" })}
/>`
    .replace(/^\s*$(?:\r\n?|\n)/gm, "")
    .replace(/(?:^|)( {4}|\t)/gm, "    ");

export const SankeyDiagramPlaygroundComponent = (): JSX.Element => (
  <Box
    sx={{
      width: "100%",
      height: { xs: "calc(100vh - 105px)", sm: "calc(100vh - 113px)" },
    }}
  >
    <Playground
      inputConfig={inputConfig}
      codeSnippet={generateSnippet}
      previewComponent={SankeyDiagramPreview}
    />
  </Box>
);
