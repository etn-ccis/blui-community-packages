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
import { data as predictiveData } from "../../data/getDayChartData";
import { LineChartFullConfig } from "../../../../../packages/bl-charts-components/src/core/LineChart";

const inputConfig: InputConfig = [
  {
    id: "type",
    type: "select",
    typeLabel: `'Standard', 'Predictive'`,
    description: "Select the chart type to be displayed",
    required: true,
    initialValue: "Standard",
    options: [
      { label: "Standard", value: "Standard" },
      { label: "Predictive", value: "Predictive" },
    ],
    category: "Chart Type",
  },
  {
    id: "legendType",
    type: "select",
    typeLabel: `'none', 'standard', 'interactive'`,
    description: "Select the type of legend to display",
    required: false,
    initialValue: "none",
    options: [
      { label: "None", value: "none" },
      { label: "Standard", value: "standard" },
      { label: "Interactive", value: "interactive" },
    ],
    category: "Optional Props",
  },
  {
    id: "tooltipType",
    type: "select",
    typeLabel: `'single', 'multi', 'none'`,
    description: "Select the type of tooltip to display",
    required: false,
    initialValue: "none",
    options: [
      { label: "None", value: "none" },
      { label: "Single Item Tooltip", value: "single" },
      { label: "Multi Item Tooltip", value: "multi" },
    ],
    category: "Optional Props",
  },
  {
    id: "dots",
    type: "boolean",
    initialValue: false,
    typeLabel: "boolean",
    description: "Show or hide ref line",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "size",
    type: "select",
    typeLabel: `'small', 'medium', 'large'`,
    description: "Size of line chart",
    required: true,
    initialValue: "medium",
    options: [
      { label: "small", value: "small" },
      { label: "medium", value: "medium" },
      { label: "large", value: "large" },
    ],
    defaultValue: "large",
    category: "Optional Props",
  },
  {
    id: "underlays",
    type: "select",
    typeLabel: `'horizontal', 'vertical'`,
    description: "Underlay configuration",
    required: false,
    options: [
      { label: "Horizontal", value: "horizontal" },
      { label: "Vertical", value: "vertical" },
    ],
    category: "Optional Props",
  },
  {
    id: "underlayLine",
    type: "boolean",
    typeLabel: "boolean",
    description: "Show or hide underlay lines",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "underlayTextOne",
    type: "string",
    typeLabel: "string",
    description: "Label for the first underlay line",
    required: false,
    defaultValue: "Warning",
    category: "Optional Props",
  },
  {
    id: "underlayTextTwo",
    type: "string",
    typeLabel: "string",
    description: "Label for the second underlay line",
    required: false,
    defaultValue: "Critical",
    category: "Optional Props",
  },
  {
    id: "thresholdOne",
    type: "number",
    typeLabel: "number",
    description: "First threshold value",
    required: false,
    defaultValue: 0,
    minValue: 0,
    maxValue: 10000,
    valueStep: 1,
    category: "Optional Props",
  },
  {
    id: "thresholdTwo",
    type: "number",
    typeLabel: "number",
    description: "Second threshold value",
    required: false,
    defaultValue: 0,
    minValue: 0,
    maxValue: 10000,
    valueStep: 1,
    category: "Optional Props",
  },
  {
    id: "startOfRange",
    type: "string",
    typeLabel: "string",
    description: "Start of the range",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "endOfRange",
    type: "string",
    typeLabel: "string",
    description: "End of the range",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "xRefLineValue",
    type: "string",
    typeLabel: "string or number",
    description:
      "x ref line value (string for Standard, number for Predictive)",
    required: false,
    initialValue: "",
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
    id: "yRefLineValue",
    type: "number",
    typeLabel: `number`,
    description: "The size of the font",
    required: false,
    minValue: 0,
    maxValue: 9800,
    valueStep: 1,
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
    id: "yRefLineStyle",
    type: "select",
    typeLabel: `'text', 'chip'`,
    description: "y ref line styles",
    required: true,
    options: [
      { label: "chip", value: "chip" },
      { label: "text", value: "text" },
    ],
    initialValue: "chip",
    category: "Optional Props",
  },
  {
    id: "xRefLineStyle",
    type: "select",
    typeLabel: `'text', 'chip'`,
    description: "Select the style of the X reference line",
    required: true,
    initialValue: "chip",
    options: [
      { label: "Chip", value: "chip" },
      { label: "Text", value: "text" },
    ],
    category: "Optional Props",
  },
  {
    id: "yAxisUnit",
    type: "string",
    typeLabel: "string",
    description: "Unit for the Y-axis",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
];

const LineChartPreview: PreviewComponent = ({ data }) => {
  const {
    legend,
    interactiveLegend,
    size,
    yRefLabelText,
    xRefLabelText,
    xRefLineValue,
    yRefLineValue,
    tooltipType,
    type,
    underlayLine,
    underlayTextOne,
    underlayTextTwo,
    ...rest
  } = data;

  const isPredictive = type === "Predictive";

  const predictiveLines = [
    {
      dataKey: "Battery",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "BatteryMeasured",
      dataLabel2: "BatteryPredicted",
      stroke: "#0088f2",
    },
    {
      dataKey: "EDF",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "EDFMeasured",
      dataLabel2: "EDFPredicted",
      stroke: "#f0cb2f",
    },
  ];

  const nonPredictiveLines = [
    { dataKey: "Battery", stroke: "#0088f2" },
    { dataKey: "EV Charger", stroke: "#f0cb2f" },
    { dataKey: "Battery1", stroke: "#f47721" },
  ];

  const adjustedXRefLineValue = isPredictive
    ? Number(xRefLineValue)
    : String(xRefLineValue);

  return (
    <Box sx={{ alignItems: "center", ml: 4, mt: 2 }}>
      <LineChartFullConfig
        data={isPredictive ? predictiveData.fields : chartData}
        lines={isPredictive ? predictiveLines : nonPredictiveLines}
        xAxisKey={isPredictive ? "x" : "name"}
        yAxisKey={isPredictive ? "y" : undefined}
        yAxisUnit="W"
        yRefLabelText={yRefLabelText}
        xRefLabelText={xRefLabelText}
        legend={legend}
        interactiveLegend={interactiveLegend}
        tooltipType={tooltipType}
        size={size}
        xRefLineValue={adjustedXRefLineValue}
        yRefLineValue={yRefLineValue}
        underlayLine={underlayLine}
        underlayTextOne={underlayTextOne}
        underlayTextTwo={underlayTextTwo}
        {...removeEmptyProps(rest)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) => {
  const isPredictive = data.type === "Predictive";

  const predictiveSnippet = `
<LineChartFullConfig 
    data={[
        {
            Battery: {
                measured: [
                    { x: 1641061810, y: 4000 },
                    { x: 1641065410, y: 3000 },
                ],
                forecast: [
                    { x: 1641069010, y: 3500 },
                    { x: 1641072610, y: 3200 },
                ],
            },
            EDF: {
                measured: [
                    { x: 1641061810, y: 2400 },
                    { x: 1641065410, y: 2200 },
                ],
                forecast: [
                    { x: 1641069010, y: 2500 },
                    { x: 1641072610, y: 2300 },
                ],
            },
        },
    ]}
    xAxisKey="x"
    yAxisKey="y"
    yAxisUnit="W"
    lines={[
        {
            dataKey: "Battery",
            dataKey1: "measured",
            dataKey2: "forecast",
            dataLabel1: "BatteryMeasured",
            dataLabel2: "BatteryPredicted",
            stroke: "#0088f2",
        },
        {
            dataKey: "EDF",
            dataKey1: "measured",
            dataKey2: "forecast",
            dataLabel1: "EDFMeasured",
            dataLabel2: "EDFPredicted",
            stroke: "#f0cb2f",
        },
    ]}
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: "\n\t" })}
/>`;

  const standardSnippet = `
<LineChartFullConfig 
    data={[
        { name: "Mon", Battery: 4000, "EV Charger": 2400, Battery1: 2400 },
        { name: "Tue", Battery: 3000, "EV Charger": 1398, Battery1: 2210 },
        { name: "Wed", Battery: 2000, "EV Charger": 9800, Battery1: 2290 },
        { name: "Thu", Battery: 2780, "EV Charger": 3908, Battery1: 2000 },
        { name: "Fri", Battery: 1890, "EV Charger": 4800, Battery1: 2181 },
        { name: "Sat", Battery: 2390, "EV Charger": 3800, Battery1: 2500 },
        { name: "Sun", Battery: 3490, "EV Charger": 4300, Battery1: 2100 },
    ]}
    xAxisKey="name"
    yAxisUnit="W"
    lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
    ]}
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: "\n\t" })}
/>`;

  return (isPredictive ? predictiveSnippet : standardSnippet)
    .replace(/^\s*$(?:\r\n?|\n)/gm, "")
    .replace(/(?:^|)( {4}|\t)/gm, "    ");
};

export const LineChartPlaygroundComponent = (): JSX.Element => (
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
      previewComponent={LineChartPreview}
    />
  </Box>
);
