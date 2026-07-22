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
  LineBarComposedChart,
  dataVisLightPalette,
} from "@blui-community/bl-charts-components";

// Default threshold zone configuration for the playground demo (green < 2000, yellow < 3000, red otherwise).
const defaultThresholdConfig = {
  threshold1Value: 2000,
  threshold1Color: "#39B620",
  threshold2Value: 3000,
  threshold2Color: "#F0AC1B",
  threshold3Color: "#CA3C3D",
};

// Returns the color only if it is a complete, valid hex/CSS color; otherwise the fallback.
// Guards against empty or partial values while typing (e.g. "" or "#CA3C3") that would
// crash MUI's color parser.
const safeColor = (c: string | undefined, fallback: string): string => {
  const trimmed = (c ?? "").trim();
  const isHex = /^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(
    trimmed,
  );
  const isFunc = /^(rgb|rgba|hsl|hsla|color)\(/.test(trimmed);
  return isHex || isFunc ? trimmed : fallback;
};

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
  yRefLineValue?: number;
  yRefLabelText?: string;
  xRefLabelText?: string;
  yRefLineStyle?: "text" | "chip";
  xRefLineStyle?: "text" | "chip";
  xRefLineValue?: string;
  isThreshold?: boolean;
  barGap?: number;
  threshold?: number;
  yAxisUnitPrefix?: string;
  yAxisUnitSuffix?: string;
  showThresholdZones?: boolean;
  threshold1Value?: number;
  threshold1Color?: string;
  threshold2Value?: number;
  threshold2Color?: string;
  threshold3Color?: string;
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
    id: "yRefLineValue",
    type: "number",
    typeLabel: `number`,
    description: "y ref line value",
    required: false,
    minValue: 0,
    maxValue: 5000,
    valueStep: 500,
    initialValue: 2500,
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
    id: "xRefLineValue",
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

  // Threshold Zones Configuration
  {
    id: "showThresholdZones",
    label: "Show Threshold Zones",
    type: "boolean",
    typeLabel: "boolean",
    description:
      "Demo the threshold zones using the Threshold 1/2/3 values and colors configured below.",
    required: false,
    initialValue: false,
    defaultValue: false,
    category: "Threshold Zones",
  },
  {
    id: "threshold1Value",
    label: "Threshold 1 Value (ifBelow)",
    type: "number",
    typeLabel: "number",
    description:
      "Upper boundary for zone 1. Values below this use Threshold 1 Color.",
    required: false,
    initialValue: 2000,
    minValue: 0,
    maxValue: 5000,
    valueStep: 100,
    defaultValue: 2000,
    category: "Threshold Zones",
  },
  {
    id: "threshold1Color",
    label: "Threshold 1 Color",
    type: "string",
    typeLabel: "string",
    description: "Color (hex) for zone 1 (values below Threshold 1 Value).",
    required: false,
    initialValue: "#39B620",
    defaultValue: "#39B620",
    category: "Threshold Zones",
  },
  {
    id: "threshold2Value",
    label: "Threshold 2 Value (ifBelow)",
    type: "number",
    typeLabel: "number",
    description:
      "Upper boundary for zone 2. Values below this (and at or above Threshold 1 Value) use Threshold 2 Color.",
    required: false,
    initialValue: 3000,
    minValue: 0,
    maxValue: 5000,
    valueStep: 100,
    defaultValue: 3000,
    category: "Threshold Zones",
  },
  {
    id: "threshold2Color",
    label: "Threshold 2 Color",
    type: "string",
    typeLabel: "string",
    description: "Color (hex) for zone 2 (values below Threshold 2 Value).",
    required: false,
    initialValue: "#F0AC1B",
    defaultValue: "#F0AC1B",
    category: "Threshold Zones",
  },
  {
    id: "threshold3Color",
    label: "Threshold 3 Color (catch-all)",
    type: "string",
    typeLabel: "string",
    description:
      "Color (hex) for the final catch-all zone (values at or above Threshold 2 Value).",
    required: false,
    initialValue: "#CA3C3D",
    defaultValue: "#CA3C3D",
    category: "Threshold Zones",
  },
];

const LineBarComposedChartPreview: PreviewComponent = ({ data: _data }) => {
  const data = _data as unknown as LineBarComposedChartPlaygroundData;
  const {
    legend,
    tooltip,
    size,
    yRefLabelText,
    xRefLabelText,
    yRefLineValue,
    yRefLineStyle,
    xRefLineValue,
    xRefLineStyle,
    showRightYAxis,
    barGap,
    threshold,
    yAxisUnitPrefix,
    yAxisUnitSuffix,
    showThresholdZones,
    threshold1Value = defaultThresholdConfig.threshold1Value,
    threshold1Color = defaultThresholdConfig.threshold1Color,
    threshold2Value = defaultThresholdConfig.threshold2Value,
    threshold2Color = defaultThresholdConfig.threshold2Color,
    threshold3Color = defaultThresholdConfig.threshold3Color,
    ...rest
  } = data;

  const t1 = threshold1Value || defaultThresholdConfig.threshold1Value;
  const c1 = safeColor(threshold1Color, defaultThresholdConfig.threshold1Color);
  const t2 = threshold2Value || defaultThresholdConfig.threshold2Value;
  const c2 = safeColor(threshold2Color, defaultThresholdConfig.threshold2Color);
  const c3 = safeColor(threshold3Color, defaultThresholdConfig.threshold3Color);

  const thresholdZones = showThresholdZones
    ? [
        { ifBelow: t1, color: c1 },
        { ifBelow: t2, color: c2 },
        { color: c3 },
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
        yRefLabelText={yRefLabelText}
        xRefLabelText={xRefLabelText}
        xRefLineValue={xRefLineValue}
        xRefLineStyle={xRefLineStyle}
        legend={legend}
        tooltip={tooltip}
        size={size}
        yRefLineValue={yRefLineValue}
        yRefLineStyle={yRefLineStyle}
        showRightYAxis={showRightYAxis}
        barGap={barGap}
        threshold={threshold}
        yAxisUnitPrefix={yAxisUnitPrefix}
        yAxisUnitSuffix={yAxisUnitSuffix}
        thresholdZones={thresholdZones}
        {...removeEmptyProps(rest)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) => {
  const playgroundData = data as unknown as LineBarComposedChartPlaygroundData;
  const t1 =
    playgroundData.threshold1Value || defaultThresholdConfig.threshold1Value;
  const c1 = safeColor(
    playgroundData.threshold1Color,
    defaultThresholdConfig.threshold1Color,
  );
  const t2 =
    playgroundData.threshold2Value || defaultThresholdConfig.threshold2Value;
  const c2 = safeColor(
    playgroundData.threshold2Color,
    defaultThresholdConfig.threshold2Color,
  );
  const c3 = safeColor(
    playgroundData.threshold3Color,
    defaultThresholdConfig.threshold3Color,
  );

  const thresholdZonesSnippet = playgroundData.showThresholdZones
    ? `
    thresholdZones={[
        { ifBelow: ${t1}, color: "${c1}" },
        { ifBelow: ${t2}, color: "${c2}" },
        { color: "${c3}" },
    ]}`
    : "";

  const skipProps = playgroundData.showThresholdZones
    ? [
        "showThresholdZones",
        "threshold1Value",
        "threshold1Color",
        "threshold2Value",
        "threshold2Color",
        "threshold3Color",
      ]
    : [
        "showThresholdZones",
        "threshold1Value",
        "threshold1Color",
        "threshold2Value",
        "threshold2Color",
        "threshold3Color",
      ];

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
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: "\n\t", skip: skipProps })}${thresholdZonesSnippet}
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
