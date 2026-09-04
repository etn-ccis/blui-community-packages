import Box from "@mui/material/Box";
import DataArrayIcon from "@mui/icons-material/DataArray";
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
  BarColumnHeatmapChart,
  BarColumnHeatmapChartProps,
  BarColumnHeatmapTooltipContext,
} from "@blui-community/bl-charts-components";
import {
  barColumnHeatmapData,
  heatmapDays,
  heatmapHours,
} from "../data";

const inputConfig: InputConfig = [
  {
    id: "legendStyle",
    type: "select",
    typeLabel: `'row', 'gradient'`,
    description: "The legend presentation",
    required: false,
    options: [
      { label: "row", value: "row" },
      { label: "gradient", value: "gradient" },
    ],
    initialValue: "row",
    defaultValue: "row",
    category: "Optional Props",
  },
  {
    id: "tooltip",
    type: "boolean",
    initialValue: true,
    typeLabel: "boolean",
    description: "Show the tooltip",
    required: false,
    defaultValue: true,
    category: "Optional Props",
  },
  {
    id: "unit",
    type: "string",
    typeLabel: "string",
    description: "Unit appended to values",
    required: false,
    initialValue: "kW",
    category: "Optional Props",
  },
  {
    id: "unitPrefix",
    type: "boolean",
    typeLabel: "boolean",
    description: "When true, the unit is placed before the value",
    required: false,
    initialValue: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "tooltipValueLabel",
    type: "string",
    typeLabel: "string",
    description: "Required when tooltip is enabled; not needed when tooltip is disabled",
    required: false,
    initialValue: "Power",
    category: "Required Props",
  },
  {
    id: "tooltipFormatterPreset",
    type: "select",
    typeLabel: `'default', 'compact'`,
    description: "Preset tooltip content",
    required: false,
    options: [
      { label: "default", value: "default" },
      { label: "compact", value: "compact" },
    ],
    initialValue: "default",
    defaultValue: "default",
    category: "Optional Props",
  },
  {
    id: "xAxisLabelFormatter",
    type: "select",
    typeLabel: `'first-letter', 'two-letters', 'full'`,
    description: "Preset formatter for x-axis labels",
    required: false,
    options: [
      { label: "first-letter", value: "first-letter" },
      { label: "two-letters", value: "two-letters" },
      { label: "full", value: "full" },
    ],
    initialValue: "first-letter",
    defaultValue: "first-letter",
    category: "Optional Props",
  },
  {
    id: "yAxisLabelFormatter",
    type: "select",
    typeLabel: `'default', 'number-with-unit'`,
    description: "Preset formatter for y-axis labels",
    required: false,
    options: [
      { label: "default", value: "default" },
      { label: "number-with-unit", value: "number-with-unit" },
    ],
    initialValue: "default",
    defaultValue: "default",
    category: "Optional Props",
  },
  {
    id: "bucketCount",
    type: "number",
    typeLabel: "number",
    description: "Number of discrete buckets for the row legend",
    required: false,
    minValue: 2,
    maxValue: 6,
    valueStep: 1,
    initialValue: 4,
    defaultValue: 4,
    category: "Optional Props",
  },
  {
    id: "thresholdPreset",
    type: "select",
    typeLabel: `'default', 'six-buckets'`,
    description: "Preset thresholds matching the selected bucket count",
    required: false,
    options: [
      { label: "default", value: "default" },
      { label: "six-buckets", value: "six-buckets" },
    ],
    initialValue: "default",
    defaultValue: "default",
    category: "Optional Props",
  },
  {
    id: "legendLabels",
    type: "select",
    typeLabel: `'generated', 'named'`,
    description: "Use generated or custom row-legend labels",
    required: false,
    options: [
      { label: "generated", value: "generated" },
      { label: "named", value: "named" },
    ],
    initialValue: "generated",
    defaultValue: "generated",
    category: "Optional Props",
  },
  {
    id: "cornerRadius",
    type: "number",
    typeLabel: "number",
    description: "Cell corner radius in px",
    required: false,
    minValue: 0,
    maxValue: 12,
    valueStep: 1,
    initialValue: 1,
    defaultValue: 1,
    category: "Optional Props",
  },
  {
    id: "cellHeight",
    type: "number",
    typeLabel: "number",
    description: "Fixed cell height in px",
    required: false,
    minValue: 1,
    maxValue: 24,
    valueStep: 0.25,
    initialValue: 8.75,
    defaultValue: 8.75,
    category: "Optional Props",
  },
  {
    id: "columnGap",
    type: "number",
    typeLabel: "number",
    description: "Horizontal gap between day columns in px",
    required: false,
    minValue: 0,
    maxValue: 40,
    valueStep: 2,
    initialValue: 24,
    defaultValue: 24,
    category: "Optional Props",
  },
  {
    id: "cellGap",
    type: "number",
    typeLabel: "number",
    description: "Vertical gap between cells within a column in px",
    required: false,
    minValue: 0,
    maxValue: 20,
    valueStep: 2,
    initialValue: 12,
    defaultValue: 12,
    category: "Optional Props",
  },
  {
    id: "gradientBarWidth",
    type: "number",
    typeLabel: "number",
    description: "Gradient bar thickness in px (8-24, multiple of 4)",
    required: false,
    minValue: 8,
    maxValue: 24,
    valueStep: 4,
    initialValue: 8,
    defaultValue: 8,
    category: "Optional Props",
  },
  {
    id: "gradientPosition",
    type: "select",
    typeLabel: `'left', 'right'`,
    description: "Which side the gradient bar is anchored to",
    required: false,
    options: [
      { label: "right", value: "right" },
      { label: "left", value: "left" },
    ],
    initialValue: "right",
    defaultValue: "right",
    category: "Optional Props",
  },
  {
    id: "gradientGap",
    type: "number",
    typeLabel: "number",
    description:
      "Gap between the heatmap plot and active gradient legend in px (playground range: 0-80)",
    required: false,
    minValue: 0,
    maxValue: 80,
    valueStep: 1,
    initialValue: 40,
    defaultValue: 40,
    category: "Optional Props",
  },
  {
    id: "valueRangePreset",
    type: "select",
    typeLabel: `'data', '0-2000'`,
    description: "Use the data range or a fixed value range",
    required: false,
    options: [
      { label: "data", value: "data" },
      { label: "0-2000", value: "0-2000" },
    ],
    initialValue: "0-2000",
    defaultValue: "0-2000",
    category: "Optional Props",
  },
  {
    id: "valueFormatterPreset",
    type: "select",
    typeLabel: `'locale', 'rounded'`,
    description: "Preset formatter for numeric values",
    required: false,
    options: [
      { label: "locale", value: "locale" },
      { label: "rounded", value: "rounded" },
    ],
    initialValue: "locale",
    defaultValue: "locale",
    category: "Optional Props",
  },
  {
    id: "height",
    type: "number",
    typeLabel: "number",
    description: "Chart height in px",
    required: false,
    minValue: 200,
    maxValue: 600,
    valueStep: 10,
    initialValue: 340,
    defaultValue: 340,
    category: "Optional Props",
  },
  {
    id: "width",
    type: "select",
    typeLabel: `'100%', '620px'`,
    description: "Responsive or fixed chart width",
    required: false,
    options: [
      { label: "100%", value: "100%" },
      { label: "620px", value: "620px" },
    ],
    initialValue: "100%",
    defaultValue: "100%",
    category: "Optional Props",
  },
  {
    id: "ariaLabel",
    type: "string",
    typeLabel: "string",
    description: "Accessible label for the chart",
    required: false,
    initialValue: "Weekly power demand heatmap",
    category: "Other Configuration",
  },
  {
    id: "emptyStateVariant",
    type: "select",
    typeLabel: `'default', 'custom-content', 'custom-props'`,
    description: "Empty-state customization",
    required: false,
    options: [
      { label: "default", value: "default" },
      { label: "custom-content", value: "custom-content" },
      { label: "custom-props", value: "custom-props" },
    ],
    initialValue: "default",
    defaultValue: "default",
    category: "Other Configuration",
  },
  {
    id: "classesPreset",
    type: "select",
    typeLabel: `'default', 'custom'`,
    description: "Preset CSS class overrides",
    required: false,
    options: [
      { label: "default", value: "default" },
      { label: "custom", value: "custom" },
    ],
    initialValue: "default",
    defaultValue: "default",
    category: "Other Configuration",
  },
  {
    id: "color",
    type: "string",
    typeLabel: "string",
    description: "Base cell color override; leave blank to use the theme color",
    required: false,
    category: "Other Configuration",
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
    category: "Other Configuration",
  },
];

const BarColumnHeatmapPreview: PreviewComponent = ({ data }) => {
  const typedData = data as Record<string, unknown>;
  const {
    showEmptyState,
    color,
    bucketCount: bucketCountInput,
    ariaLabel,
    xAxisLabelFormatter,
    yAxisLabelFormatter,
    tooltipFormatterPreset,
    tooltipValueLabel,
    thresholdPreset,
    legendLabels,
    valueRangePreset,
    valueFormatterPreset,
    emptyStateVariant,
    classesPreset,
    ...rest
  } = typedData;
  const resolvedColor =
    typeof color === "string" && color.trim() ? color.trim() : undefined;
  const xLabelFormatter =
    xAxisLabelFormatter === "two-letters"
      ? (label: string) => label.slice(0, 2)
      : xAxisLabelFormatter === "full"
        ? (label: string) => label
        : (label: string) => label.charAt(0);
  const yLabelFormatter =
    yAxisLabelFormatter === "number-with-unit"
      ? (label: string) => `${label} hrs`
      : undefined;
  const thresholds =
    thresholdPreset === "six-buckets"
      ? [300, 600, 900, 1200, 1600]
      : [400, 800, 1200];
  const bucketCount =
    thresholdPreset === "six-buckets" ? 6 : Number(bucketCountInput ?? 4);
  const resolvedLegendLabels =
    legendLabels === "named"
      ? bucketCount === 6
        ? ["Very high", "High", "Upper typical", "Lower typical", "Low", "Very low"]
        : ["High", "Typical high", "Typical", "Typical low"]
      : undefined;
  const resolvedValueRange =
    valueRangePreset === "data" ? undefined : ([0, 2000] as [number, number]);
  const resolvedValueFormatter =
    valueFormatterPreset === "rounded"
      ? (value: number) => String(Math.round(value))
      : undefined;
  const resolvedTooltipValueLabel =
    typeof tooltipValueLabel === "string" && tooltipValueLabel.trim()
      ? tooltipValueLabel
      : "Power";
  const tooltipEnabled = rest.tooltip !== false;
  const resolvedTooltipFormatter =
    tooltipFormatterPreset === "compact"
      ? ({
          xLabel,
          yLabel,
          formattedValue,
          color,
        }: BarColumnHeatmapTooltipContext) =>
          `<div style="font-family:Open Sans;padding:4px"><strong>${xLabel} ${yLabel}</strong><div style="color:${color};margin-top:4px">${formattedValue}</div></div>`
      : undefined;
  const resolvedClasses =
    classesPreset === "custom"
      ? { root: "playground-heatmap", chartContainer: "playground-heatmap-chart" }
      : undefined;
  const resolvedEmptyContent =
    emptyStateVariant === "custom-content" ? (
      <Box sx={{ textAlign: "center", p: 2 }}>
        <strong>No readings</strong>
        <Box component="div" sx={{ color: "text.secondary" }}>
          Select another range.
        </Box>
      </Box>
    ) : undefined;
  const resolvedEmptyProps =
    emptyStateVariant === "custom-props"
      ? {
          title: "No demand readings",
          description: "Select another range.",
          icon: <DataArrayIcon />,
        }
      : undefined;

  return (
    <Box sx={{ alignItems: "center", mx: 4, mt: 4, maxWidth: "100%" }}>
      <BarColumnHeatmapChart
        data={showEmptyState ? [] : barColumnHeatmapData}
        xAxisLabels={heatmapDays}
        yAxisLabels={heatmapHours}
        xAxisLabelFormatter={xLabelFormatter}
        yAxisLabelFormatter={yLabelFormatter}
        bucketCount={bucketCount}
        legendLabels={resolvedLegendLabels}
        valueRange={resolvedValueRange}
        thresholds={thresholds}
        valueFormatter={resolvedValueFormatter}
        tooltipFormatter={resolvedTooltipFormatter}
        tooltip={tooltipEnabled}
        tooltipValueLabel={resolvedTooltipValueLabel}
        emptyStateContent={resolvedEmptyContent}
        emptyStateProps={resolvedEmptyProps}
        classes={resolvedClasses}
        color={resolvedColor}
        ariaLabel={typeof ariaLabel === "string" ? ariaLabel : undefined}
        {...(removeEmptyProps(rest) as Partial<BarColumnHeatmapChartProps>)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) =>
  `<BarColumnHeatmapChart
    data={barColumnHeatmapData}
    xAxisLabels={heatmapDays}
    yAxisLabels={heatmapHours}
    xAxisLabelFormatter={(day) => day.charAt(0)}
    valueRange={[0, 2000]}
    thresholds={[400, 800, 1200]}
    ${data.tooltip !== false ? `tooltipValueLabel="${data.tooltipValueLabel || "Power"}"` : ""}
    ${data.color ? `color="${data.color}"` : ""}
    ${getPropsToString(getPropsMapping(data, inputConfig), {
      join: "\n\t",
      skip: [
        "showEmptyState",
        "color",
        "tooltipValueLabel",
        "xAxisLabelFormatter",
        "yAxisLabelFormatter",
        "tooltipFormatterPreset",
        "thresholdPreset",
        "legendLabels",
        "valueRangePreset",
        "valueFormatterPreset",
        "emptyStateVariant",
        "classesPreset",
      ],
    })}
/>`
    .replace(/^\s*$(?:\r\n?|\n)/gm, "")
    .replace(/(?:^|)( {4}|\t)/gm, "    ");

export const BarColumnHeatmapPlayground = (): JSX.Element => (
  <Box
    sx={{
      width: "100%",
      height: { xs: "calc(100vh - 105px)", sm: "calc(100vh - 113px)" },
    }}
  >
    <Playground
      inputConfig={inputConfig}
      codeSnippet={generateSnippet}
      previewComponent={BarColumnHeatmapPreview}
    />
  </Box>
);
