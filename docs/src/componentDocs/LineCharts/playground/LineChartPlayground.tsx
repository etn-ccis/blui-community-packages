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
import { data as dynamicData } from "../../data/generatedData";

import { LineChart } from "@blui-community/bl-charts-components";
import moment from "moment";

const inputConfig: InputConfig = [
  {
    id: "type",
    type: "select",
    typeLabel: `'standard', 'predictive', 'dynamic'`,
    description: "Select the chart type to display",
    required: true,
    initialValue: "standard",
    options: [
      { label: "Standard", value: "standard" },
      { label: "Predictive", value: "predictive" },
      { label: "Dynamic", value: "dynamic" },
    ],
    category: "Required Props",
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
    id: "size",
    type: "select",
    typeLabel: `'small', 'medium', 'large'`,
    description: "Size of the line chart",
    required: true,
    initialValue: "medium",
    options: [
      { label: "Small", value: "small" },
      { label: "Medium", value: "medium" },
      { label: "Large", value: "large" },
    ],
    defaultValue: "large",
    category: "Optional Props",
  },
  {
    id: "dots",
    type: "boolean",
    initialValue: false,
    typeLabel: "boolean",
    description: "Show or hide dots on the chart",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "yRefLineValue",
    type: "number",
    typeLabel: "number",
    description: "Y-axis reference line value",
    required: false,
    minValue: 0,
    maxValue: 9800,
    valueStep: 1,
    defaultValue: 0,
    category: "Optional Props",
  },
  {
    id: "yRefLabelText",
    type: "string",
    typeLabel: "string",
    description: "The label text for the y-axis reference line",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "yRefLineStyle",
    type: "select",
    typeLabel: `'text', 'chip'`,
    description: "The style of the x-axis reference line label",
    required: false,
    initialValue: "text",
    options: [
      { label: "Text", value: "text" },
      { label: "Chip", value: "chip" },
    ],
    category: "Optional Props",
  },
  {
    id: "granularity",
    type: "select",
    typeLabel: `'day', 'week', 'month', 'year'`,
    description: "Time granularities for dynamic data",
    required: false,
    initialValue: "day",
    options: [
      { label: "day", value: "day" },
      { label: "week", value: "week" },
      { label: "month", value: "month" },
      { label: "year", value: "year" },
    ],
    defaultValue: "day",
    category: "Optional Props",
  },
  {
    id: "xRefLineValue",
    type: "string",
    typeLabel: "string or number",
    description: "x ref line value",
    required: false,
    initialValue: "",
    category: "Optional Props",
  },
  {
    id: "xRefLabelText",
    type: "string",
    typeLabel: "string",
    description: "The label text for the x-axis reference line",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "xRefLineStyle",
    type: "select",
    typeLabel: `'text', 'chip'`,
    description: "The style of the x-axis reference line label",
    required: false,
    initialValue: "text",
    options: [
      { label: "Text", value: "text" },
      { label: "Chip", value: "chip" },
    ],
    category: "Optional Props",
  },
  {
    id: "underlays",
    type: "select",
    typeLabel: `'horizontal', 'vertical'`,
    description: "The type of underlay to display",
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
    description: "Show or hide reference lines at the underlay boundaries",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "underlayTextOne",
    type: "string",
    typeLabel: "string",
    description: "The label text for the first underlay boundary",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "underlayTextTwo",
    type: "string",
    typeLabel: "string",
    description: "The label text for the second underlay boundary",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "thresholdOne",
    type: "number",
    typeLabel: "number",
    description: "First threshold value for Horizontal underlays",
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
    description: "Second threshold value for Horizontal underlays",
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
    description: "Start of the range for Vertical underlays",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "endOfRange",
    type: "string",
    typeLabel: "string",
    description: "End of the range for Vertical underlays",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "useMinMaxDomain",
    type: "boolean",
    typeLabel: "boolean",
    description:
      "Whether to use the minimum and maximum values of the dataset for the Y-axis domain",
    required: false,
    defaultValue: false,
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
    granularity,
    ...rest
  } = data;

  const isPredictive = type === "predictive";
  const isDynamic = type === "dynamic";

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

  const dynamicLines = [{ dataKey: "avg", stroke: "#0088f2" }];

  const nonPredictiveLines = [
    { dataKey: "Battery", stroke: "#0088f2" },
    { dataKey: "EV Charger", stroke: "#f0cb2f" },
    { dataKey: "Battery1", stroke: "#f47721" },
  ];

  const timeStringToTimestamp = (time: string): number => {
    const [hour, minute] = time.split(":").map(Number);
    const hardcodedDate = new Date(2022, 7, 10); // August 10th, 2022 (month is 0-indexed)
    const date = new Date(
      hardcodedDate.getFullYear(),
      hardcodedDate.getMonth(),
      hardcodedDate.getDate(),
      hour,
      minute,
      0,
      0,
    );
    return date.getTime();
  };

  const reverseMonthToDayOfYear = (monthAbbreviation: string): number => {
    const currentYear = new Date().getFullYear(); // Get the current year
    const date = moment(`${monthAbbreviation} 1`, "MMM D").year(currentYear); // Parse the month abbreviation
    return date.dayOfYear(); // Get the day of the year
  };
  const getFullWeekdayName = (abbreviation: string): string => {
    return moment(abbreviation, "ddd").format("dddd");
  };

  const adjustedXRefLineValue =
    isDynamic && granularity === "week"
      ? getFullWeekdayName(String(xRefLineValue))
      : isDynamic && granularity === "year"
        ? reverseMonthToDayOfYear(String(xRefLineValue))
        : isDynamic && granularity === "day"
          ? timeStringToTimestamp(String(xRefLineValue))
          : isPredictive || isDynamic
            ? Number(xRefLineValue)
            : String(xRefLineValue);
  return (
    <Box sx={{ alignItems: "center", ml: 4, mt: 2 }}>
      <LineChart
        type={type || "standard"}
        data={
          isDynamic
            ? dynamicData
            : isPredictive
              ? predictiveData.fields
              : chartData
        }
        lines={
          isDynamic
            ? dynamicLines
            : isPredictive
              ? predictiveLines
              : nonPredictiveLines
        }
        xAxisKey={isDynamic ? "timestamp" : isPredictive ? "x" : "name"}
        yAxisKey={isPredictive ? "y" : undefined}
        yAxisUnit="W"
        yRefLabelText={yRefLabelText}
        xRefLabelText={xRefLabelText}
        legend={isDynamic ? true : legend}
        interactiveLegend={interactiveLegend}
        tooltipType={tooltipType}
        size={size}
        xRefLineValue={adjustedXRefLineValue}
        yRefLineValue={yRefLineValue}
        tooltip
        {...removeEmptyProps(rest)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) => {
  const isDynamic = data.type === "dynamic";
  const isPredictive = data.type === "predictive";

  const predictiveSnippet = `
<LineChart 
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
    ${getPropsToString(getPropsMapping(data, inputConfig), {
      join: "\n\t",
    })}
/>`;

  const dynamicSnippet = `<LineChart 
    data={{
      partial: {
        day: [
          {
            timestamp: 1660086000000,
            humanReadable: "Wednesday, August 10th, 2022 4:30:00 AM",
            ev: "6550.28",
            pv: "2445.79",
            amt: "2045.99",
            avg: "7601.98",
          },
        ],
        week: [
          {
            timestamp: 1659965400000,
            humanReadable: "Monday, August 8th, 2022 7:00:00 PM",
            ev: "9588.19",
            pv: "2609.17",
            amt: "4472.72",
            avg: "9508.99",
          },
        ],
        month: [
          {
            timestamp: 1659360600000,
            humanReadable: "Monday, August 1st, 2022 7:00:00 PM",
            ev: "9829.77",
            pv: "6157.03",
            amt: "7780.23",
            avg: "2221.52",
          },
        ],
        year: [
          {
            timestamp: 1641043800000,
            humanReadable: "Saturday, January 1st, 2022 7:00:00 PM",
            ev: "4056.95",
            pv: "3666.55",
            amt: "9691.56",
            avg: "7969.18",
          },
        ],
      },
    }}
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: "\n\t" })}
  />`;

  const standardSnippet = `
<LineChart 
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
    ${getPropsToString(getPropsMapping(data, inputConfig), {
      join: "\n\t",
    })}
/>`;

  return (
    isDynamic
      ? dynamicSnippet
      : isPredictive
        ? predictiveSnippet
        : standardSnippet
  )
    .replace(/^\s*$(?:\r\n?|\n)/gm, "")
    .replace(/(?:^|)( {4}|\t)/gm, "    ");
};

export const LineChartPlaygroundComponent = (): JSX.Element => {
  return (
    <Box
      sx={{
        width: "100%",
        height: { xs: "calc(100vh - 105px)", sm: "calc(100vh - 113px)" },
        "& .mediumAxis, & .largeAxis, & .smallAxis": {
          mx: "auto",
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
};
