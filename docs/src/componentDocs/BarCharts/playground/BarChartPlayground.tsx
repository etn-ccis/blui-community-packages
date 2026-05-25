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
import { data as chartData } from "../../data/data";
import { BarChart } from "@blui-community/bl-charts-components";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";

const inputConfig: InputConfig = [
  {
    id: "legend",
    type: "boolean",
    initialValue: true,
    typeLabel: "boolean",
    description: "Show the legend of chart",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "tooltip",
    type: "boolean",
    initialValue: true,
    typeLabel: "boolean",
    description: "Show the tooltip",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "size",
    type: "select",
    typeLabel: `'small', 'medium', 'large'`,
    description: "Size of bar chart",
    required: true,
    initialValue: "large",
    options: [
      { label: "small", value: "small" },
      { label: "medium", value: "medium" },
      { label: "large", value: "large" },
    ],
    defaultValue: "medium",
    category: "Optional Props",
  },
  {
    id: "xRefLineValue",
    type: "select",
    typeLabel: `'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'`,
    description: "x ref line value",
    required: true,
    initialValue: "Wed",
    options: [
      { label: "Mon", value: "Mon" },
      { label: "Tue", value: "Tue" },
      { label: "Wed", value: "Wed" },
      { label: "Thu", value: "Thu" },
      { label: "Fri", value: "Fri" },
      { label: "Sat", value: "Sat" },
      { label: "Sun", value: "Sun" },
    ],
    category: "Optional Props",
  },
  {
    id: "yRefLineValue",
    type: "number",
    typeLabel: `number`,
    description: "y ref line value",
    required: false,
    minValue: 0,
    maxValue: 4000,
    valueStep: 1000,
    initialValue: 2000,
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "yRefLabelText",
    label: "yRefLabelText",
    type: "string",
    typeLabel: "string",
    description: "The y Ref Label Text",
    required: false,
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "xRefLabelText",
    label: "xRefLabelText",
    type: "string",
    typeLabel: "string",
    description: "The x Ref Label Text",
    required: false,
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "yRefLineStyle",
    type: "select",
    typeLabel: `'text', 'chip'`,
    description: "The y Ref line style",
    required: true,
    options: [
      { label: "text", value: "text" },
      { label: "chip", value: "chip" },
    ],
    initialValue: "text",
    category: "Optional Props",
  },
  {
    id: "xRefLineStyle",
    type: "select",
    typeLabel: `'text', 'chip'`,
    description: "The x Ref line style",
    required: true,
    options: [
      { label: "text", value: "text" },
      { label: "chip", value: "chip" },
    ],
    initialValue: "text",
    category: "Optional Props",
  },
];

const BarChartPreview: PreviewComponent = ({ data }) => {
  const {
    legend,
    tooltip,
    size,
    yRefLabelText,
    xRefLabelText,
    xRefLineValue,
    yRefLineValue,
    yRefLineStyle,
    ...rest
  } = data;
  return (
    <Box sx={{ alignItems: "center", ml: 4, mt: 2 }}>
      <BarChart
        data={chartData}
        bars={[{ dataKey: "Battery" }]}
        xAxisKey="name"
        yAxisUnit="W"
        yRefLabelText={yRefLabelText}
        xRefLabelText={xRefLabelText}
        legend={legend}
        tooltip={tooltip}
        size={size}
        xRefLineValue={xRefLineValue}
        yRefLineValue={yRefLineValue}
        yRefLineStyle={yRefLineStyle}
        thresholdZones={[
          {
            min: 2000,
            max: 3000,
            color: "#4CAF50",
            icon: <CheckCircleIcon fontSize="small" />,
          },
          {
            min: 3000,
            max: 3500,
            color: "#FF9800",
            icon: <WarningIcon fontSize="small" />,
          },
          {
            min: 3500,
            max: 4000,
            color: "#F44336",
            icon: <ErrorIcon fontSize="small" />,
          },
        ]}
        threshold={3000}
        // orientation="horizontal"
        {...removeEmptyProps(rest)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) =>
  `<BarChart 
    bars={[{ dataKey: "Battery" }]}
    data={[
    {
        name: "Mon",
        Battery: 4000,
        "EV Charger": 2400,
        Battery1: 2400,
        "EV Charger1": -1000,
    },
    {
        name: "Tue",
        Battery: 3000,
        "EV Charger": 1398,
        Battery1: 2210,
        "EV Charger1": -2000,
    },
    {
        name: "Wed",
        Battery: 2000,
        "EV Charger": 9800,
        Battery1: 2290,
        "EV Charger1": -1245,
    },
    {
        name: "Thu",
        Battery: 2780,
        "EV Charger": 3908,
        Battery1: 2000,
        "EV Charger1": -1356,
    },
    {
        name: "Fri",
        Battery: 1890,
        "EV Charger": 4800,
        Battery1: 2181,
        "EV Charger1": -3452,
    },
    {
        name: "Sat",
        Battery: 2390,
        "EV Charger": 3800,
        Battery1: 2500,
        "EV Charger1": -1235,
    },
    {
        name: "Sun",
        Battery: 3490,
        "EV Charger": 4300,
        Battery1: 2100,
        "EV Charger1": -2300,
    },
    ]}
    xAxisKey="name"
    yAxisUnit="W"
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: "\n\t" })}
/>`
    .replace(/^\s*$(?:\r\n?|\n)/gm, "")
    .replace(/(?:^|)( {4}|\t)/gm, "    ");

export const BarChartPlaygroundComponent = (): JSX.Element => (
  <Box
    sx={{
      width: "100%",
      height: { xs: "calc(100vh - 105px)", sm: "calc(100vh - 113px)" },
      "& .mediumAxis, & .largeAxis, & .smallAxis": {
        margin: "auto",
      },
    }}
  >
    <Playground
      inputConfig={inputConfig}
      codeSnippet={generateSnippet}
      previewComponent={BarChartPreview}
    />
  </Box>
);
