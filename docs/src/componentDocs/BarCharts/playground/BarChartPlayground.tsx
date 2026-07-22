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
import { BarChart, ChartUnderlay } from "@blui-community/bl-charts-components";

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
    id: "xReferenceLineValue",
    type: "select",
    typeLabel: `'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'`,
    description: "X reference line value",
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
    id: "yReferenceLineValue",
    type: "number",
    typeLabel: `number`,
    description: "Y reference line value",
    required: false,
    minValue: 0,
    maxValue: 4000,
    valueStep: 1000,
    initialValue: 3000,
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "yReferenceLineLabel",
    label: "yReferenceLineLabel",
    type: "string",
    typeLabel: "string",
    description: "The Y reference line label",
    required: false,
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "xReferenceLineLabel",
    label: "xReferenceLineLabel",
    type: "string",
    typeLabel: "string",
    description: "The X reference line label",
    required: false,
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "yReferenceLineStyle",
    type: "select",
    typeLabel: `'text', 'chip'`,
    description: "The Y reference line label style",
    required: true,
    options: [
      { label: "text", value: "text" },
      { label: "chip", value: "chip" },
    ],
    initialValue: "text",
    category: "Optional Props",
  },
  {
    id: "xReferenceLineStyle",
    type: "select",
    typeLabel: `'text', 'chip'`,
    description: "The X reference line label style",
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
    id: "underlayOrientation",
    type: "select",
    typeLabel: `'horizontal', 'vertical'`,
    description: "The orientation of underlay threshold bands",
    required: false,
    options: [
      { label: "horizontal", value: "horizontal" },
      { label: "vertical", value: "vertical" },
    ],
    category: "Optional Props",
  },
  {
    id: "underlayThresholdOne",
    type: "string",
    typeLabel: "number | string",
    description: "First underlay threshold boundary",
    required: false,
    category: "Optional Props",
  },
  {
    id: "underlayThresholdTwo",
    type: "string",
    typeLabel: "number | string",
    description: "Second underlay threshold boundary",
    required: false,
    category: "Optional Props",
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
    id: "barSize",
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
    id: "showEmptyState",
    type: "boolean",
    initialValue: false,
    typeLabel: "boolean",
    description:
      "Toggle to show the chart with empty data (for testing empty state)",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
];

const BarChartPreview: PreviewComponent = ({ data }) => {
  const typedData = data as Record<string, any>;
  const {
    legend,
    tooltip,
    size,
    yReferenceLineLabel,
    xReferenceLineLabel,
    xReferenceLineValue,
    yReferenceLineValue,
    yReferenceLineStyle,
    xReferenceLineStyle,
    yAxisUnitPrefix,
    yAxisUnitSuffix,
    orientation,
    legendType,
    threshold,
    thresholdColor,
    underlayOrientation,
    underlayThresholdOne,
    underlayThresholdTwo,
    barGap,
    barSize,
    gridLineCount,
    showEmptyState,
    ...rest
  } = typedData;

  const xRefLabel =
    typeof xReferenceLineLabel === "string" ? xReferenceLineLabel : undefined;
  const yRefLabel =
    typeof yReferenceLineLabel === "string" ? yReferenceLineLabel : undefined;
  const xRefStyle =
    xReferenceLineStyle === "chip" || xReferenceLineStyle === "text"
      ? xReferenceLineStyle
      : undefined;
  const yRefStyle =
    yReferenceLineStyle === "chip" || yReferenceLineStyle === "text"
      ? yReferenceLineStyle
      : undefined;

  const xReferenceLines:
    | Array<{ value: string | number; label?: string; style?: "text" | "chip" }>
    | undefined =
    xReferenceLineValue !== undefined && xReferenceLineValue !== ""
      ? [
          {
            value: xReferenceLineValue as string | number,
            label: xRefLabel,
            style: xRefStyle,
          },
        ]
      : undefined;

  const yReferenceLines:
    | Array<{ value: string | number; label?: string; style?: "text" | "chip" }>
    | undefined =
    yReferenceLineValue !== undefined &&
    yReferenceLineValue !== null &&
    yReferenceLineValue !== ""
      ? [
          {
            value: Number(yReferenceLineValue),
            label: yRefLabel,
            style: yRefStyle,
          },
        ]
      : undefined;

  const underlay =
    underlayOrientation &&
    underlayThresholdOne !== "" &&
    underlayThresholdOne !== undefined &&
    underlayThresholdTwo !== "" &&
    underlayThresholdTwo !== undefined ? (
      <ChartUnderlay
        orientation={underlayOrientation as "horizontal" | "vertical"}
        thresholds={
          underlayOrientation === "horizontal"
            ? [Number(underlayThresholdOne), Number(underlayThresholdTwo)]
            : [String(underlayThresholdOne), String(underlayThresholdTwo)]
        }
      />
    ) : undefined;

  return (
    <Box sx={{ alignItems: "center", ml: 4, mt: 2 }}>
      <BarChart
        data={showEmptyState ? [] : chartData}
        bars={[{ dataKey: "Battery" }, { dataKey: "EV Charger" }]}
        xAxisKey="name"
        yAxisUnit="W"
        legend={legend}
        tooltip={tooltip}
        size={size}
        xReferenceLines={xReferenceLines}
        yReferenceLines={yReferenceLines}
        yAxisUnitPrefix={yAxisUnitPrefix}
        yAxisUnitSuffix={yAxisUnitSuffix}
        orientation={orientation}
        legendType={legendType}
        threshold={threshold}
        thresholdColor={thresholdColor}
        underlay={underlay}
        barGap={barGap}
        barSize={barSize}
        gridLineCount={gridLineCount}
        {...removeEmptyProps(rest)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) =>
  `<BarChart 
    bars={[{ dataKey: "Battery" }, { dataKey: "EV Charger" }]}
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
    ${
      data.xReferenceLineValue !== undefined && data.xReferenceLineValue !== ""
        ? `xReferenceLines={[{ value: "${data.xReferenceLineValue}", label: ${
            data.xReferenceLineLabel ? `"${data.xReferenceLineLabel}"` : "undefined"
          }, style: "${data.xReferenceLineStyle || "text"}" }]}`
        : ""
    }
    ${
      data.underlayOrientation &&
      data.underlayThresholdOne !== "" &&
      data.underlayThresholdOne !== undefined &&
      data.underlayThresholdTwo !== "" &&
      data.underlayThresholdTwo !== undefined
        ? `underlay={<ChartUnderlay orientation="${data.underlayOrientation}" thresholds={[${
            data.underlayOrientation === "horizontal"
              ? `${Number(data.underlayThresholdOne)}, ${Number(
                  data.underlayThresholdTwo,
                )}`
              : `"${String(data.underlayThresholdOne)}", "${String(
                  data.underlayThresholdTwo,
                )}"`
          }]} />}`
        : ""
    }
    ${
      data.yReferenceLineValue !== undefined &&
      data.yReferenceLineValue !== null &&
      data.yReferenceLineValue !== ""
        ? `yReferenceLines={[{ value: ${Number(data.yReferenceLineValue)}, label: ${
            data.yReferenceLineLabel ? `"${data.yReferenceLineLabel}"` : "undefined"
          }, style: "${data.yReferenceLineStyle || "text"}" }]}`
        : ""
    }
    ${getPropsToString(getPropsMapping(data, inputConfig), {
      join: "\n\t",
      skip: [
        "showEmptyState",
        "xReferenceLineValue",
        "yReferenceLineValue",
        "xReferenceLineLabel",
        "yReferenceLineLabel",
        "xReferenceLineStyle",
        "yReferenceLineStyle",
        "underlayOrientation",
        "underlayThresholdOne",
        "underlayThresholdTwo",
      ],
    })}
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
