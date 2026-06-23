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
import { data as chartData } from "../../data/PieChartData";
import { PieChart } from "@blui-community/bl-charts-components";

const inputConfig: InputConfig = [
  {
    id: "tooltip",
    type: "boolean",
    initialValue: true,
    typeLabel: "boolean",
    description: "Show tooltip on segment hover",
    required: false,
    defaultValue: true,
    category: "Optional Props",
  },
  {
    id: "variant",
    type: "select",
    typeLabel: `'pie' | 'ring'`,
    description:
      "Chart shape: 'pie' renders a solid circle; 'ring' renders a hollow donut with a central value",
    required: false,
    initialValue: "pie",
    defaultValue: "pie",
    options: [
      { label: "pie", value: "pie" },
      { label: "ring", value: "ring" },
    ],
    category: "Optional Props",
  },
  {
    id: "showLegendValues",
    type: "select",
    typeLabel: `'off' | 'horizontal' | 'vertical'`,
    description: "Show value and unit next to each legend label",
    required: false,
    initialValue: "off",
    defaultValue: "off",
    options: [
      { label: "off", value: "off" },
      { label: "horizontal", value: "horizontal" },
      { label: "vertical", value: "vertical" },
    ],
    category: "Optional Props",
  },
  {
    id: "size",
    type: "select",
    typeLabel: `'small', 'medium', 'large'`,
    description: "Size of pie chart",
    required: true,
    initialValue: "large",
    options: [
      { label: "small", value: "small" },
      { label: "medium", value: "medium" },
      { label: "large", value: "large" },
    ],
    defaultValue: "large",
    category: "Optional Props",
  },
  {
    id: "legend",
    type: "select",
    typeLabel: `'left', 'right', 'off'`,
    description: "Size of pie chart",
    required: true,
    initialValue: "right",
    options: [
      { label: "left", value: "left" },
      { label: "right", value: "right" },
      { label: "off", value: "off" },
    ],
    defaultValue: "left",
    category: "Optional Props",
  },
  {
    id: "showVerticalLegendPercentage",
    type: "boolean",
    initialValue: false,
    typeLabel: "boolean",
    description:
      'When showLegendValues="vertical", also show percentage and use a two-column grid layout',
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "hideCentralValue",
    type: "boolean",
    initialValue: false,
    typeLabel: "boolean",
    description:
      "When variant='ring', hide the total value and unit from the center of the ring.",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
];

const PieChartPreview: PreviewComponent = ({ data }) => {
  const {
    size,
    variant,
    legend,
    showLegendValues,
    showVerticalLegendPercentage,
    hideCentralValue,
    tooltip,
    ...rest
  } = data;
  return (
    <Box
      sx={{
        display: "flex",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <PieChart
        data={chartData}
        size={size as "small" | "medium" | "large"}
        variant={variant as "pie" | "ring"}
        legend={legend as "left" | "right" | "off"}
        showLegendValues={showLegendValues as "off" | "horizontal" | "vertical"}
        showVerticalLegendPercentage={showVerticalLegendPercentage as boolean}
        hideCentralValue={hideCentralValue as boolean}
        tooltip={tooltip as boolean}
        {...removeEmptyProps(rest)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) =>
  `<PieChart
    data={[
        { name: "Electric Grid", value: 5520, unit: "kWh" },
        { name: "Solar Panels", value: 3000, unit: "kWh" },
        { name: "xStorage", value: 1920, unit: "kWh" },
        { name: "EV Chargers", value: 1200, unit: "kWh" },
        { name: "Other Loads", value: 360, unit: "kWh" },
    ]}
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: "\n\t" })}
/>`
    .replace(/^\s*$(?:\r\n?|\n)/gm, "")
    .replace(/(?:^|)( {4}|\t)/gm, "    ");

export const PieChartPlaygroundComponent = (): JSX.Element => (
  <Box
    sx={{
      width: "100%",
      height: { xs: "calc(100vh - 105px)", sm: "calc(100vh - 113px)" },
      "& .mediumAxis": {
        maxWidth: "500px",
      },
      "& .smallAxis": {
        maxWidth: "400px",
      },
      "& .mediumAxis, & .largeAxis, & .smallAxis": {
        margin: "auto",
      },
    }}
  >
    <Playground
      inputConfig={inputConfig}
      codeSnippet={generateSnippet}
      previewComponent={PieChartPreview}
    />
  </Box>
);
