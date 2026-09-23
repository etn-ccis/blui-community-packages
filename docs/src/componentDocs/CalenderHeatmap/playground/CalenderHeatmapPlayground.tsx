import Box from "@mui/material/Box";
import GlobalStyles from "@mui/material/GlobalStyles";
import Description from "@mui/icons-material/Description";
import {
  CodeSnippetFunction,
  InputConfig,
  Playground,
  PreviewComponent,
  getPropsMapping,
  getPropsToString,
} from "@brightlayer-ui/react-doc-components";
import { removeEmptyProps } from "../../../utils";
import {
  CalenderHeatmapChart,
  CalenderHeatmapChartProps,
  CalenderHeatmapTooltipContext,
} from "@blui-community/bl-charts-components";
import { calendarHeatmapData, calendarHeatmapYear } from "../data";

const inputConfig: InputConfig = [
  {
    id: "year",
    type: "number",
    typeLabel: "number",
    description: "Calendar year to display",
    required: true,
    minValue: 2020,
    maxValue: 2030,
    valueStep: 1,
    initialValue: calendarHeatmapYear,
    defaultValue: calendarHeatmapYear,
    category: "Required Props",
  },
  {
    id: "legendStyle",
    type: "select",
    typeLabel: "'row' | 'gradient'",
    description: "Legend presentation",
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
    id: "legendCount",
    type: "number",
    typeLabel: "number",
    description: "Number of legend buckets",
    required: false,
    minValue: 1,
    maxValue: 6,
    valueStep: 1,
    initialValue: 4,
    defaultValue: 4,
    category: "Optional Props",
  },
  {
    id: "legendBoundaryPreset",
    type: "select",
    typeLabel: "'none' | 'default' | 'three-level'",
    description: "Preset explicit bucket boundaries",
    required: false,
    options: [
      { label: "none", value: "none" },
      { label: "default", value: "default" },
      { label: "three-level", value: "three-level" },
    ],
    initialValue: "none",
    defaultValue: "none",
    category: "Other Configuration",
  },
  {
    id: "legendLabelsPreset",
    type: "select",
    typeLabel: "'generated' | 'named'",
    description: "Generated or named row-legend labels",
    required: false,
    options: [
      { label: "generated", value: "generated" },
      { label: "named", value: "named" },
    ],
    initialValue: "generated",
    defaultValue: "generated",
    category: "Other Configuration",
  },
  {
    id: "legendColorsPreset",
    type: "select",
    typeLabel: "'default' | 'multi-color' | 'highest-only'",
    description: "Preset per-bucket colors and opacities",
    required: false,
    options: [
      { label: "default", value: "default" },
      { label: "multi-color", value: "multi-color" },
      { label: "highest-only", value: "highest-only" },
    ],
    initialValue: "default",
    defaultValue: "default",
    category: "Other Configuration",
  },
  {
    id: "color",
    type: "color",
    typeLabel: "string",
    description: "Base cell and legend color",
    required: false,
    initialValue: "#005EB8",
    category: "Optional Props",
  },
  {
    id: "cornerRadius",
    type: "number",
    typeLabel: "number",
    description: "Cell corner radius",
    required: false,
    minValue: 0,
    maxValue: 8,
    valueStep: 1,
    initialValue: 1,
    defaultValue: 1,
    category: "Optional Props",
  },
  {
    id: "cellGap",
    type: "number",
    typeLabel: "number",
    description: "Gap between cells",
    required: false,
    minValue: 0,
    maxValue: 8,
    valueStep: 1,
    initialValue: 2,
    defaultValue: 2,
    category: "Optional Props",
  },
  {
    id: "columnGap",
    type: "number",
    typeLabel: "number",
    description: "Gap between month groups",
    required: false,
    minValue: 0,
    maxValue: 40,
    valueStep: 1,
    initialValue: 2,
    defaultValue: 2,
    category: "Optional Props",
  },
  {
    id: "gradientPosition",
    type: "select",
    typeLabel: "'left' | 'right'",
    description:
      "Position of the gradient legend bar when legendStyle is 'gradient'",
    required: false,
    options: [
      { label: "left", value: "left" },
      { label: "right", value: "right" },
    ],
    initialValue: "right",
    defaultValue: "right",
    category: "Optional Props",
  },
  {
    id: "gradientBarWidth",
    type: "number",
    typeLabel: "number",
    description: "Gradient bar width",
    required: false,
    minValue: 8,
    maxValue: 24,
    valueStep: 4,
    initialValue: 8,
    defaultValue: 8,
    category: "Optional Props",
  },
  {
    id: "rangeMin",
    type: "number",
    typeLabel: "number",
    description: "Color scale minimum",
    required: false,
    minValue: 0,
    maxValue: 1000,
    valueStep: 100,
    initialValue: 0,
    defaultValue: 0,
    category: "Other Configuration",
  },
  {
    id: "rangeMax",
    type: "number",
    typeLabel: "number",
    description: "Color scale maximum",
    required: false,
    minValue: 1000,
    maxValue: 4000,
    valueStep: 100,
    initialValue: 2000,
    defaultValue: 2000,
    category: "Other Configuration",
  },
  {
    id: "unit",
    type: "string",
    typeLabel: "string",
    description: "Value unit",
    required: false,
    initialValue: "kW",
    category: "Optional Props",
  },
  {
    id: "unitPrefix",
    type: "boolean",
    typeLabel: "boolean",
    description: "Place unit before value",
    required: false,
    initialValue: false,
    defaultValue: false,
    category: "Optional Props",
  },
  {
    id: "tooltip",
    type: "boolean",
    typeLabel: "boolean",
    description: "Show hover and keyboard-focus tooltips",
    required: false,
    initialValue: true,
    defaultValue: true,
    category: "Optional Props",
  },
  {
    id: "tooltipValueLabel",
    type: "string",
    typeLabel: "string",
    description: "Label shown beside the tooltip value",
    required: false,
    initialValue: "Power",
    defaultValue: "Value",
    category: "Optional Props",
  },
  {
    id: "tooltipFormatterPreset",
    type: "select",
    typeLabel: "'default' | 'compact'",
    description: "Preset custom tooltip content",
    required: false,
    options: [
      { label: "default", value: "default" },
      { label: "compact", value: "compact" },
    ],
    initialValue: "default",
    defaultValue: "default",
    category: "Other Configuration",
  },
  {
    id: "yAxisLabelFormatter",
    type: "select",
    typeLabel: "'full' | 'short'",
    description: "Preset formatter for weekday y-axis labels",
    required: false,
    options: [
      { label: "full", value: "full" },
      { label: "short", value: "short" },
    ],
    initialValue: "full",
    defaultValue: "full",
    category: "Other Configuration",
  },
  {
    id: "xAxisLabelFormatter",
    type: "select",
    typeLabel: "'short' | 'numeric' | 'full'",
    description: "Preset formatter for month x-axis labels",
    required: false,
    options: [
      { label: "short", value: "short" },
      { label: "numeric", value: "numeric" },
      { label: "full", value: "full" },
    ],
    initialValue: "short",
    defaultValue: "short",
    category: "Other Configuration",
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
    initialValue: 236,
    defaultValue: 236,
    category: "Optional Props",
  },
  {
    id: "width",
    type: "select",
    typeLabel: "'100%' | '1514px'",
    description: "Responsive or fixed chart width",
    required: false,
    options: [
      { label: "100%", value: "100%" },
      { label: "1514px", value: "1514px" },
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
    initialValue: "Annual power demand heatmap",
    category: "Other Configuration",
  },
  {
    id: "classesPreset",
    type: "select",
    typeLabel: "'default' | 'outlined'",
    description: "Preset root and chart-container class overrides",
    required: false,
    options: [
      { label: "default", value: "default" },
      { label: "outlined", value: "outlined" },
    ],
    initialValue: "default",
    defaultValue: "default",
    category: "Other Configuration",
  },
  {
    id: "showEmptyState",
    type: "boolean",
    typeLabel: "boolean",
    description: "Render empty data to preview the empty state",
    required: false,
    initialValue: false,
    defaultValue: false,
    category: "Other Configuration",
  },
  {
    id: "emptyStateTitle",
    type: "string",
    typeLabel: "string",
    description: "Empty-state title",
    required: false,
    initialValue: "No daily readings",
    category: "Other Configuration",
  },
  {
    id: "emptyStateDescription",
    type: "string",
    typeLabel: "string",
    description: "Empty-state description",
    required: false,
    initialValue: "Choose another year or connect a data source.",
    category: "Other Configuration",
  },
];

const getEffectiveLegendCount = (data: Record<string, unknown>): number => {
  if (data.legendBoundaryPreset === "three-level") return 3;
  if (data.legendBoundaryPreset === "default") return 4;
  return Math.max(1, Math.floor(Number(data.legendCount ?? 4)));
};

const CalenderHeatmapPreview: PreviewComponent = ({ data }) => {
  const typedData = data as Record<string, unknown>;
  const {
    year: yearInput,
    legendCount: legendCountInput,
    legendBoundaryPreset,
    legendLabelsPreset,
    legendColorsPreset,
    rangeMin,
    rangeMax,
    tooltipFormatterPreset,
    yAxisLabelFormatter,
    xAxisLabelFormatter,
    classesPreset,
    showEmptyState,
    emptyStateTitle,
    emptyStateDescription,
    ariaLabel,
    color,
    ...rest
  } = typedData;
  const year = Number(yearInput ?? calendarHeatmapYear);
  const legendCount = Math.max(1, Math.floor(Number(legendCountInput ?? 4)));
  const legendBoundaries =
    legendBoundaryPreset === "default"
      ? [500, 1000, 1500]
      : legendBoundaryPreset === "three-level"
        ? [600, 1400]
        : undefined;
  const effectiveLegendCount = getEffectiveLegendCount(typedData);
  const legendLabels =
    legendLabelsPreset === "named"
      ? Array.from(
          { length: effectiveLegendCount },
          (_, index) => `Level ${effectiveLegendCount - index}`,
        )
      : undefined;
  const legendColors =
    legendColorsPreset === "multi-color"
      ? Array.from(
          { length: effectiveLegendCount },
          (_, index) =>
            ["#8B1A1A", "#CA3C3D", "#F47721", "#F0CB2F", "#A5B51C", "#39B620"][
              index % 6
            ],
        )
      : legendColorsPreset === "highest-only"
        ? [
            { color: "#C2130E", opacity: 0.9 },
            ...Array.from({ length: effectiveLegendCount - 1 }, () => null),
          ]
        : undefined;
  const resolvedYAxisLabelFormatter =
    yAxisLabelFormatter === "short"
      ? (label: string): string => label.slice(0, 3)
      : undefined;
  const resolvedXAxisLabelFormatter =
    xAxisLabelFormatter === "numeric"
      ? (_label: string, index: number): string => String(index + 1)
      : xAxisLabelFormatter === "full"
        ? (_label: string, index: number): string =>
            [
              "January",
              "February",
              "March",
              "April",
              "May",
              "June",
              "July",
              "August",
              "September",
              "October",
              "November",
              "December",
            ][index]
        : undefined;
  const tooltipFormatter =
    tooltipFormatterPreset === "compact"
      ? ({
          dateLabel,
          dayLabel,
          formattedValue,
        }: CalenderHeatmapTooltipContext) => (
          <Box sx={{ fontFamily: "Open Sans", p: 0.5 }}>
            <strong>{`${dateLabel} · ${dayLabel}`}</strong>
            <Box sx={{ mt: 0.5 }}>{formattedValue}</Box>
          </Box>
        )
      : undefined;
  const classes =
    classesPreset === "outlined"
      ? {
          root: "playground-calendar-heatmap",
          chartContainer: "playground-calendar-canvas",
        }
      : undefined;
  const resolvedColor =
    typeof color === "string" && color.trim() ? color.trim() : undefined;
  const yearData = calendarHeatmapData.map((point) => ({
    ...point,
    date: String(point.date).replace(/^\d{4}/, String(year)),
  }));

  return (
    <Box sx={{ width: "100%", minWidth: 900, p: 3 }}>
      <GlobalStyles
        styles={{
          ".playground-calendar-heatmap": {
            border: "1px solid rgba(66, 78, 84, 0.2)",
          },
          ".playground-calendar-canvas": {
            borderBottom: "1px solid rgba(66, 78, 84, 0.12)",
          },
        }}
      />
      <CalenderHeatmapChart
        data={showEmptyState ? [] : yearData}
        year={year}
        {...(legendBoundaries ? { legendBoundaries } : { legendCount })}
        legendLabels={legendLabels}
        legendColors={legendColors}
        valueRange={[Number(rangeMin ?? 0), Number(rangeMax ?? 2000)]}
        tooltipFormatter={tooltipFormatter}
        xAxisLabelFormatter={resolvedXAxisLabelFormatter}
        yAxisLabelFormatter={resolvedYAxisLabelFormatter}
        classes={classes}
        color={resolvedColor}
        ariaLabel={typeof ariaLabel === "string" ? ariaLabel : undefined}
        emptyStateProps={{
          icon: <Description />,
          title:
            typeof emptyStateTitle === "string"
              ? emptyStateTitle
              : "No daily readings",
          description:
            typeof emptyStateDescription === "string"
              ? emptyStateDescription
              : "Choose another year or connect a data source.",
        }}
        {...(removeEmptyProps(rest) as Partial<
          Omit<CalenderHeatmapChartProps, "data" | "year" | "ref">
        >)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) => {
  const effectiveLegendCount = getEffectiveLegendCount(data);
  const namedLegendLabels = Array.from(
    { length: effectiveLegendCount },
    (_, index) => `"Level ${effectiveLegendCount - index}"`,
  ).join(", ");

  return `<CalenderHeatmapChart
    data={${data.showEmptyState ? "[]" : "calendarHeatmapData"}}
    year={${data.year ?? calendarHeatmapYear}}
    valueRange={[${data.rangeMin ?? 0}, ${data.rangeMax ?? 2000}]}
    ${data.legendBoundaryPreset === "default" ? "legendBoundaries={[500, 1000, 1500]}" : data.legendBoundaryPreset === "three-level" ? "legendBoundaries={[600, 1400]}" : `legendCount={${data.legendCount ?? 4}}`}
    ${data.legendLabelsPreset === "named" ? `legendLabels={[${namedLegendLabels}]}` : ""}
    ${data.legendColorsPreset === "multi-color" ? 'legendColors={["#8B1A1A", "#CA3C3D", "#F47721", "#F0CB2F"]}' : data.legendColorsPreset === "highest-only" ? 'legendColors={[{ color: "#C2130E", opacity: 0.9 }, null, null, null]}' : ""}
    ${data.yAxisLabelFormatter === "short" ? "yAxisLabelFormatter={(label) => label.slice(0, 3)}" : ""}
    ${data.xAxisLabelFormatter === "numeric" ? "xAxisLabelFormatter={(_label, index) => String(index + 1)}" : data.xAxisLabelFormatter === "full" ? 'xAxisLabelFormatter={(_label, index) => ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][index]}' : ""}
    ${data.tooltipFormatterPreset === "compact" ? "tooltipFormatter={({ dateLabel, dayLabel, formattedValue }) => `${dateLabel} · ${dayLabel}: ${formattedValue}`}" : ""}
    ${data.classesPreset === "outlined" ? 'classes={{ root: "playground-calendar-heatmap", chartContainer: "playground-calendar-canvas" }}' : ""}
    ${data.showEmptyState ? `emptyStateProps={{ icon: <Description />, title: "${data.emptyStateTitle || "No daily readings"}", description: "${data.emptyStateDescription || "Choose another year or connect a data source."}" }}` : ""}
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: "\n    ", skip: ["year", "legendCount", "legendBoundaryPreset", "legendLabelsPreset", "legendColorsPreset", "rangeMin", "rangeMax", "tooltipFormatterPreset", "yAxisLabelFormatter", "xAxisLabelFormatter", "classesPreset", "showEmptyState", "emptyStateTitle", "emptyStateDescription"] })}
/>`.replace(/^\s*$(?:\r\n?|\n)/gm, "");
};

export const CalenderHeatmapPlayground = (): JSX.Element => (
  <Box
    sx={{
      width: "100%",
      height: { xs: "calc(100vh - 105px)", sm: "calc(100vh - 113px)" },
    }}
  >
    <Playground
      inputConfig={inputConfig}
      codeSnippet={generateSnippet}
      previewComponent={CalenderHeatmapPreview}
    />
  </Box>
);
