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
import {
  ChartUnderlay,
  LineBarComposedChart,
  dataVisLightPalette,
} from "@blui-community/bl-charts-components";

const chartData = [
  {
    name: "Mon",
    Consumption: 4000,
    Production: 3200,
    Temperature: 22,
    Humidity: 65,
  },
  {
    name: "Tue",
    Consumption: 3000,
    Production: 2800,
    Temperature: 24,
    Humidity: 72,
  },
  {
    name: "Wed",
    Consumption: 2000,
    Production: 2400,
    Temperature: 23,
    Humidity: 68,
  },
  {
    name: "Thu",
    Consumption: 2780,
    Production: 3100,
    Temperature: 25,
    Humidity: 70,
  },
  {
    name: "Fri",
    Consumption: 1890,
    Production: 2200,
    Temperature: 26,
    Humidity: 75,
  },
  {
    name: "Sat",
    Consumption: 2390,
    Production: 2600,
    Temperature: 24,
    Humidity: 80,
  },
  {
    name: "Sun",
    Consumption: 3490,
    Production: 3000,
    Temperature: 22,
    Humidity: 78,
  },
];

type LineBarComposedChartPlaygroundData = {
  legend?: boolean;
  legendType?: "circle" | "checkbox";
  tooltip?: boolean;
  size?: "small" | "medium" | "large";
  showRightYAxis?: boolean;
  yReferenceLineValue?: number;
  yReferenceLineLabel?: string;
  xReferenceLineLabel?: string;
  yReferenceLineStyle?: "text" | "chip";
  xReferenceLineStyle?: "text" | "chip";
  xReferenceLineValue?: string;
  isThreshold?: boolean;
  barGap?: number;
  threshold?: number;
  yAxisUnitPrefix?: string;
  yAxisUnitSuffix?: string;
  showUnderlay?: boolean;
  underlayOrientation?: "horizontal" | "vertical";
  underlayThresholdOne?: number | string;
  underlayThresholdTwo?: number | string;
};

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
    id: "legendType",
    type: "select",
    typeLabel: `'circle', 'checkbox'`,
    description: "Type of legend to display",
    required: false,
    initialValue: "circle",
    options: [
      { label: "Circle", value: "circle" },
      { label: "Checkbox", value: "checkbox" },
    ],
    defaultValue: "circle",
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
    description: "Size of line bar chart",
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
    id: "showRightYAxis",
    type: "boolean",
    initialValue: true,
    typeLabel: "boolean",
    description: "Show secondary Y-axis on the right",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "yReferenceLineValue",
    type: "number",
    typeLabel: `number`,
    description: "First Y reference line value",
    required: false,
    minValue: 0,
    maxValue: 5000,
    valueStep: 500,
    initialValue: 2500,
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "yReferenceLineLabel",
    label: "yReferenceLines[0].label",
    type: "string",
    typeLabel: "string",
    description: "The Y reference line label",
    required: false,
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "xReferenceLineLabel",
    label: "xReferenceLines[0].label",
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
    id: "xReferenceLineValue",
    type: "select",
    typeLabel: `'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'`,
    description: "The x-axis reference line value",
    required: false,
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
    id: "isThreshold",
    type: "boolean",
    initialValue: false,
    typeLabel: "boolean",
    description: "Enable threshold-based bar color switching",
    required: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "threshold",
    type: "number",
    typeLabel: "number",
    description: "Bars exceeding this value will use thresholdColor",
    required: false,
    minValue: 0,
    maxValue: 5000,
    valueStep: 500,
    initialValue: 0,
    defaultValue: "inherit",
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
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "yAxisUnitPrefix",
    label: "yAxisUnitPrefix",
    type: "string",
    typeLabel: "string",
    description:
      "Prefix to display before the left Y axis unit (e.g., '$' for currency)",
    required: false,
    initialValue: "",
    defaultValue: "inherit",
    category: "Optional Props",
  },
  {
    id: "yAxisUnitSuffix",
    label: "yAxisUnitSuffix",
    type: "string",
    typeLabel: "string",
    description: "Suffix to display after the left Y axis unit",
    required: false,
    initialValue: "",
    defaultValue: "inherit",
    category: "Optional Props",
  },

  // Underlay Configuration
  {
    id: "showUnderlay",
    label: "Show Underlay",
    type: "boolean",
    typeLabel: "boolean",
    description: "Render shared underlay threshold bands behind the chart.",
    required: false,
    initialValue: false,
    defaultValue: false,
    category: "Underlay",
  },
  {
    id: "underlayOrientation",
    label: "Underlay Orientation",
    type: "select",
    typeLabel: `'horizontal', 'vertical'`,
    description: "The direction of threshold bands.",
    required: false,
    initialValue: "horizontal",
    options: [
      { label: "Horizontal", value: "horizontal" },
      { label: "Vertical", value: "vertical" },
    ],
    category: "Underlay",
  },
  {
    id: "underlayThresholdOne",
    label: "Underlay Threshold One",
    type: "string",
    typeLabel: "string or number",
    description:
      "First boundary value for the underlay. Use numbers for horizontal orientation.",
    required: false,
    initialValue: "2000",
    category: "Underlay",
  },
  {
    id: "underlayThresholdTwo",
    label: "Underlay Threshold Two",
    type: "string",
    typeLabel: "string or number",
    description:
      "Second boundary value for the underlay. Use numbers for horizontal orientation.",
    required: false,
    initialValue: "3000",
    category: "Underlay",
  },
];

const LineBarComposedChartPreview: PreviewComponent = ({ data: _data }) => {
  const data = _data as unknown as LineBarComposedChartPlaygroundData;
  const {
    legend,
    tooltip,
    size,
    yReferenceLineLabel,
    xReferenceLineLabel,
    yReferenceLineValue,
    yReferenceLineStyle,
    xReferenceLineValue,
    xReferenceLineStyle,
    showRightYAxis,
    barGap,
    threshold,
    yAxisUnitPrefix,
    yAxisUnitSuffix,
    showUnderlay,
    underlayOrientation,
    underlayThresholdOne,
    underlayThresholdTwo,
    ...rest
  } = data;

  const underlay =
    showUnderlay &&
    underlayOrientation &&
    underlayThresholdOne !== undefined &&
    underlayThresholdOne !== "" &&
    underlayThresholdTwo !== undefined &&
    underlayThresholdTwo !== "" ? (
      <ChartUnderlay
        orientation={underlayOrientation as "horizontal" | "vertical"}
        thresholds={
          underlayOrientation === "horizontal"
            ? [Number(underlayThresholdOne), Number(underlayThresholdTwo)]
            : [String(underlayThresholdOne), String(underlayThresholdTwo)]
        }
      />
    ) : undefined;

  const yReferenceLines =
    yReferenceLineValue !== "" &&
    yReferenceLineValue !== undefined &&
    Number(yReferenceLineValue) !== 0
      ? [
          {
            value: Number(yReferenceLineValue),
            label: yReferenceLineLabel || undefined,
            style: (yReferenceLineStyle as "text" | "chip") || "text",
          },
        ]
      : undefined;

  const xReferenceLines =
    xReferenceLineValue !== "" && xReferenceLineValue !== undefined
      ? [
          {
            value: String(xReferenceLineValue),
            label: xReferenceLineLabel || undefined,
            style: (xReferenceLineStyle as "text" | "chip") || "text",
          },
        ]
      : undefined;

  return (
    <Box sx={{ alignItems: "center", ml: 4, mt: 2 }}>
      <LineBarComposedChart
        data={chartData}
        xAxisKey="name"
        bars={[
          {
            dataKey: "Consumption",
            unit: "kWh",
            fill: dataVisLightPalette.primaryBlue,
          },
          {
            dataKey: "Production",
            unit: "kWh",
            fill: dataVisLightPalette.teal,
          },
        ]}
        lines={[
          {
            dataKey: "Temperature",
            unit: "C",
            unitPrefix: "~",
            unitSuffix: "°",
            yAxisId: "right",
            stroke: dataVisLightPalette.sunset,
          },
          {
            dataKey: "Humidity",
            unit: "%",
            yAxisId: "right2",
            stroke: dataVisLightPalette.citron,
          },
        ]}
        yAxisUnit="kWh"
        xReferenceLines={xReferenceLines}
        yReferenceLines={yReferenceLines}
        legend={legend}
        tooltip={tooltip}
        size={size}
        showRightYAxis={showRightYAxis}
        barGap={barGap}
        threshold={threshold}
        yAxisUnitPrefix={yAxisUnitPrefix}
        yAxisUnitSuffix={yAxisUnitSuffix}
        underlay={underlay}
        {...removeEmptyProps(rest)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) => {
  const playgroundData = data as unknown as LineBarComposedChartPlaygroundData;
  const underlaySnippet =
    playgroundData.showUnderlay &&
    playgroundData.underlayOrientation &&
    playgroundData.underlayThresholdOne !== undefined &&
    playgroundData.underlayThresholdOne !== "" &&
    playgroundData.underlayThresholdTwo !== undefined &&
    playgroundData.underlayThresholdTwo !== ""
      ? `
    underlay={
      <ChartUnderlay
        orientation="${playgroundData.underlayOrientation}"
        thresholds={[${
          playgroundData.underlayOrientation === "horizontal"
            ? `${Number(playgroundData.underlayThresholdOne)}, ${Number(playgroundData.underlayThresholdTwo)}`
            : `"${String(playgroundData.underlayThresholdOne)}", "${String(playgroundData.underlayThresholdTwo)}"`
        }]}
      />
    }`
      : "";

  const skipProps = [
    "yReferenceLineValue",
    "yReferenceLineLabel",
    "yReferenceLineStyle",
    "xReferenceLineValue",
    "xReferenceLineLabel",
    "xReferenceLineStyle",
    "showUnderlay",
    "underlayOrientation",
    "underlayThresholdOne",
    "underlayThresholdTwo",
  ];

  const yReferenceLinesSnippet =
    playgroundData.yReferenceLineValue !== "" &&
    playgroundData.yReferenceLineValue !== undefined &&
    Number(playgroundData.yReferenceLineValue) !== 0
      ? `
    yReferenceLines={[
      { value: ${Number(playgroundData.yReferenceLineValue)}, label: "${playgroundData.yReferenceLineLabel ?? ""}", style: "${playgroundData.yReferenceLineStyle ?? "text"}" }
    ]}`
      : "";

  const xReferenceLinesSnippet =
    playgroundData.xReferenceLineValue !== "" && playgroundData.xReferenceLineValue !== undefined
      ? `
    xReferenceLines={[
      { value: "${playgroundData.xReferenceLineValue}", label: "${playgroundData.xReferenceLineLabel ?? ""}", style: "${playgroundData.xReferenceLineStyle ?? "text"}" }
    ]}`
      : "";

  return `<LineBarComposedChart 
    data={[
      { name: "Mon", Consumption: 4000, Production: 3200, Temperature: 22, Humidity: 65 },
      { name: "Tue", Consumption: 3000, Production: 2800, Temperature: 24, Humidity: 72 },
      { name: "Wed", Consumption: 2000, Production: 2400, Temperature: 23, Humidity: 68 },
      { name: "Thu", Consumption: 2780, Production: 3100, Temperature: 25, Humidity: 70 },
      { name: "Fri", Consumption: 1890, Production: 2200, Temperature: 26, Humidity: 75 },
      { name: "Sat", Consumption: 2390, Production: 2600, Temperature: 24, Humidity: 80 },
      { name: "Sun", Consumption: 3490, Production: 3000, Temperature: 22, Humidity: 78 },
    ]}
    xAxisKey="name"
    bars={[
      { dataKey: "Consumption", unit: "kWh", fill: dataVisLightPalette.primaryBlue },
      { dataKey: "Production", unit: "kWh", fill: dataVisLightPalette.teal }
    ]}
    lines={[
      { dataKey: "Temperature", yAxisId: "right", stroke: dataVisLightPalette.sunset },
      { dataKey: "Humidity", unit: "%", yAxisId: "right2", stroke: dataVisLightPalette.citron }
    ]}
    yAxisUnit="kWh"
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: "\n\t", skip: skipProps })}${xReferenceLinesSnippet}${yReferenceLinesSnippet}${underlaySnippet}
/>`
    .replace(/^\s*$(?:\r\n?|\n)/gm, "")
    .replace(/(?:^|)( {4}|\t)/gm, "    ");
};

export const LineBarComposedChartPlaygroundComponent = (): JSX.Element => (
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
      previewComponent={LineBarComposedChartPreview}
    />
  </Box>
);
