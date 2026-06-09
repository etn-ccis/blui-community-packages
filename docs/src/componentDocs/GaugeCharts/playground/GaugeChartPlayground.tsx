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
import { GaugeChart } from "@blui-community/bl-charts-components";

const inputConfig: InputConfig = [
  {
    id: "value",
    type: "number",
    initialValue: 83452,
    typeLabel: "number",
    description: "The current value to display",
    required: true,
    category: "Required Props",
  },
  {
    id: "min",
    type: "number",
    initialValue: 0,
    typeLabel: "number",
    description: "Minimum value of the gauge",
    required: false,
    defaultValue: 0,
    category: "Optional Props",
  },
  {
    id: "max",
    type: "number",
    initialValue: 111270,
    typeLabel: "number",
    description: "Maximum value of the gauge",
    required: false,
    defaultValue: 100,
    category: "Optional Props",
  },
  {
    id: "label",
    type: "string",
    initialValue: "Power Usage",
    typeLabel: "string",
    description: "Label displayed below the value",
    required: false,
    category: "Optional Props",
  },
  {
    id: "unit",
    type: "string",
    initialValue: "kW",
    typeLabel: "string",
    description: "Unit displayed after the value",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "size",
    type: "select",
    typeLabel: `'small' | 'medium' | 'large'`,
    description: "Size of the gauge chart",
    required: false,
    initialValue: "medium",
    options: [
      { label: "small", value: "small" },
      { label: "medium", value: "medium" },
      { label: "large", value: "large" },
    ],
    defaultValue: "medium",
    category: "Optional Props",
  },
  {
    id: "color",
    type: "color",
    // initialValue: "#0088f2",
    typeLabel: "string",
    description: "Color of the gauge fill",
    required: false,
    // defaultValue: "#0088f2",
    category: "Optional Props",
  },
  {
    id: "trackColor",
    type: "color",
    initialValue: "#e0e0e0",
    typeLabel: "string",
    description: "Color of the gauge background track",
    required: false,
    defaultValue: "#e0e0e0",
    category: "Optional Props",
  },
  {
    id: "showValue",
    type: "boolean",
    initialValue: true,
    typeLabel: "boolean",
    description: "Whether to show the value text",
    required: false,
    defaultValue: true,
    category: "Optional Props",
  },
];

const GaugeChartPreview: PreviewComponent = ({ data }) => {
  const {
    value,
    min,
    max,
    label,
    unit,
    size,
    color,
    trackColor,
    showValue,
    ...rest
  } = data;
  return (
    <Box
      sx={{ alignItems: "center", display: "flex", justifyContent: "center" }}
    >
      <GaugeChart
        value={value}
        min={min}
        max={max}
        label={label}
        unit={unit}
        size={size}
        color={color}
        trackColor={trackColor}
        showValue={showValue}
        {...removeEmptyProps(rest)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) =>
  `<GaugeChart
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: "\n\t" })}
/>`
    .replace(/^\s*$(?:\r\n?|\n)/gm, "")
    .replace(/(?:^|)( {4}|\t)/gm, "    ");

export const GaugeChartPlaygroundComponent = (): JSX.Element => (
  <Box
    sx={{
      width: "100%",
      height: { xs: "calc(100vh - 105px)", sm: "calc(100vh - 113px)" },
    }}
  >
    <Playground
      inputConfig={inputConfig}
      codeSnippet={generateSnippet}
      previewComponent={GaugeChartPreview}
    />
  </Box>
);
