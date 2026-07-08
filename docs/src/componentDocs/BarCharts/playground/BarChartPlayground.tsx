import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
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
  {
    id: "yAxisUnitPrefix",
    label: "yAxisUnitPrefix",
    type: "string",
    typeLabel: "string",
    description:
      "Unit prefix displayed before the Y-axis value (e.g., '$' for '$100')",
    required: false,
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "yAxisUnitSuffix",
    label: "yAxisUnitSuffix",
    type: "string",
    typeLabel: "string",
    description:
      "Unit suffix displayed after the Y-axis value (e.g., '%' for '100%')",
    required: false,
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "orientation",
    type: "select",
    typeLabel: `'vertical', 'horizontal'`,
    description: "The orientation of the bar chart",
    required: false,
    options: [
      { label: "vertical", value: "vertical" },
      { label: "horizontal", value: "horizontal" },
    ],
    initialValue: "vertical",
    defaultValue: "vertical",
    category: "Optional Props",
  },
  {
    id: "legendType",
    type: "select",
    typeLabel: `'circle', 'checkbox'`,
    description: "The type of legend to display",
    required: false,
    options: [
      { label: "circle", value: "circle" },
      { label: "checkbox", value: "checkbox" },
    ],
    initialValue: "circle",
    defaultValue: "circle",
    category: "Optional Props",
  },
  {
    id: "showCursor",
    type: "boolean",
    initialValue: false,
    typeLabel: "boolean",
    description:
      "Show a vertical dashed cursor line when hovering over the chart",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "threshold",
    type: "number",
    typeLabel: "number",
    description:
      "Threshold value - bars exceeding this value will use the thresholdColor",
    required: false,
    minValue: 0,
    maxValue: 10000,
    valueStep: 500,
    initialValue: 2000,
    category: "Optional Props",
  },
  {
    id: "thresholdColor",
    label: "thresholdColor",
    type: "string",
    typeLabel: "string",
    description: "Color to apply to bars that exceed the threshold value",
    required: false,
    category: "Optional Props",
    initialValue: "#CA3C3D",
  },
  {
    id: "barGap",
    type: "number",
    typeLabel: "number",
    description: "Gap between bars in a grouped bar chart",
    required: false,
    minValue: 0,
    maxValue: 20,
    valueStep: 2,
    initialValue: 4,
    defaultValue: 4,
    category: "Optional Props",
  },
  {
    id: "barWidth",
    type: "number",
    typeLabel: "number",
    description:
      "Width of each bar in pixels (8-40, should be a multiple of 4)",
    required: false,
    minValue: 8,
    maxValue: 40,
    valueStep: 4,
    initialValue: 24,
    defaultValue: 24,
    category: "Optional Props",
  },
  {
    id: "gridLineCount",
    type: "number",
    typeLabel: "number",
    description: "Number of grid lines (and Y-axis ticks) to display",
    required: false,
    minValue: 2,
    maxValue: 10,
    valueStep: 1,
    initialValue: 7,
    category: "Optional Props",
  },
  {
    id: "emptyStateContent",
    type: "select",
    typeLabel: "ReactNode",
    description: "Content to display when data array is empty",
    required: false,
    options: [
      { label: "None", value: "none" },
      { label: "Simple Text", value: "text" },
      { label: "Styled Box", value: "box" },
    ],
    initialValue: "none",
    category: "Optional Props",
  },
];

const getEmptyStateContent = (value: string): React.ReactNode => {
  switch (value) {
    case "text":
      return <Typography color="text.secondary">No data available</Typography>;
    case "box":
      return (
        <Box
          sx={{
            p: 4,
            textAlign: "center",
            bgcolor: "action.hover",
            borderRadius: 1,
          }}
        >
          <Typography variant="h6">No Data</Typography>
          <Typography color="text.secondary">
            Please provide data to display the chart
          </Typography>
        </Box>
      );
    default:
      return undefined;
  }
};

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
    xRefLineStyle,
    yAxisUnitPrefix,
    yAxisUnitSuffix,
    orientation,
    legendType,
    showCursor,
    threshold,
    thresholdColor,
    barGap,
    barWidth,
    gridLineCount,
    emptyStateContent,
    ...rest
  } = data;
  return (
    <Box sx={{ alignItems: "center", ml: 4, mt: 2 }}>
      <BarChart
        data={chartData}
        bars={[{ dataKey: "Battery" }]}
        xAxisKey="name"
        yAxisUnit="W"
        legend={legend}
        tooltip={tooltip}
        size={size}
        yRefLabelText={yRefLabelText}
        xRefLabelText={xRefLabelText}
        xRefLineValue={xRefLineValue}
        yRefLineValue={yRefLineValue}
        yRefLineStyle={yRefLineStyle}
        xRefLineStyle={xRefLineStyle}
        yAxisUnitPrefix={yAxisUnitPrefix}
        yAxisUnitSuffix={yAxisUnitSuffix}
        orientation={orientation}
        legendType={legendType}
        showCursor={showCursor}
        threshold={threshold}
        thresholdColor={thresholdColor}
        barGap={barGap}
        barWidth={barWidth}
        gridLineCount={gridLineCount}
        emptyStateContent={getEmptyStateContent(emptyStateContent)}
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
    size="${data.size}"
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
