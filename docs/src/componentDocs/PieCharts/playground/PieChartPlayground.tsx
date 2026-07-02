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
import { PieChart, PieChartLegendItemContext } from "@blui-community/bl-charts-components";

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
    description: "Position of the legend",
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
  // Legend overrides
  {
    id: "maxLegendItems",
    type: "number",
    typeLabel: "number",
    description: "Maximum number of legend items to display. Extra items are hidden.",
    required: false,
    initialValue: "",
    defaultValue: "",
    category: "Legend Overrides",
  },
  {
    id: "formatLegendLabel",
    type: "select",
    typeLabel: "(ctx: PieChartLegendItemContext) => ReactNode",
    description: "Custom render for each legend label. Choose a preset to preview.",
    required: false,
    initialValue: "none",
    defaultValue: "none",
    options: [
      { label: "none (default)", value: "none" },
      { label: "UPPERCASE name", value: "uppercase" },
      { label: "#index Name", value: "with-index" },
    ],
    category: "Legend Overrides",
  },
  {
    id: "formatLegendValue",
    type: "select",
    typeLabel: "(ctx: PieChartLegendItemContext) => string | null",
    description:
      "Custom format for the legend value. Requires showLegendValues ≠ 'off' to be visible.",
    required: false,
    initialValue: "none",
    defaultValue: "none",
    options: [
      { label: "none (default)", value: "none" },
      { label: "Abbreviated (1.2k)", value: "abbreviated" },
      { label: "Value + unit", value: "with-unit" },
    ],
    category: "Legend Overrides",
  },
  {
    id: "formatLegendPercentage",
    type: "select",
    typeLabel: "(ctx: PieChartLegendItemContext) => string | null",
    description:
      "Custom format for the legend percentage. Requires showLegendValues='vertical' + showVerticalLegendPercentage=true.",
    required: false,
    initialValue: "none",
    defaultValue: "none",
    options: [
      { label: "none (default)", value: "none" },
      { label: "1 decimal place", value: "one-decimal" },
      { label: "Hidden (null)", value: "hidden" },
    ],
    category: "Legend Overrides",
  },
  // Slice overrides
  {
    id: "maxSlices",
    type: "number",
    typeLabel: "number",
    description: "Maximum number of slices to render. Slices beyond this index are hidden.",
    required: false,
    initialValue: "",
    defaultValue: "",
    category: "Slice Overrides",
  },
  // Ring center overrides
  {
    id: "centerValue",
    type: "string",
    typeLabel: "string | number | null",
    description:
      "Override the value displayed in the ring center. Only applies when variant='ring'.",
    required: false,
    initialValue: "",
    defaultValue: "",
    category: "Ring Center Overrides",
  },
  {
    id: "centerUnit",
    type: "string",
    typeLabel: "string",
    description:
      "Override the unit string shown in the ring center. Defaults to data[0].unit. Only applies when variant='ring'.",
    required: false,
    initialValue: "",
    defaultValue: "",
    category: "Ring Center Overrides",
  },
  {
    id: "centerUnitPosition",
    type: "select",
    typeLabel: `'prefix' | 'suffix'`,
    description:
      "Render the unit before the center value ('prefix') or below it ('suffix'). Only applies when variant='ring'.",
    required: false,
    initialValue: "suffix",
    defaultValue: "suffix",
    options: [
      { label: "suffix", value: "suffix" },
      { label: "prefix", value: "prefix" },
    ],
    category: "Ring Center Overrides",
  },
];

// ── Preset → function mappings ─────────────────────────────────────────────
const RENDER_LEGEND_LABEL_MAP: Record<string, (ctx: PieChartLegendItemContext) => React.ReactNode> = {
  uppercase: ({ item }) => item.name.toUpperCase(),
  "with-index": ({ item, index }) => `#${index + 1} ${item.name}`,
};

const FORMAT_LEGEND_VALUE_MAP: Record<string, (ctx: PieChartLegendItemContext) => string | null> = {
  abbreviated: ({ item }) =>
    item.value >= 1000 ? `${(item.value / 1000).toFixed(1)}k` : String(item.value),
  "with-unit": ({ item }) => `${item.value.toLocaleString()} ${item.unit ?? ""}`,
};

const FORMAT_LEGEND_PERCENTAGE_MAP: Record<string, (ctx: PieChartLegendItemContext) => string | null> = {
  "one-decimal": ({ item, total }) => ((item.value / total) * 100).toFixed(1),
  hidden: () => null,
};

const FN_PROP_IDS = ["formatLegendLabel", "formatLegendValue", "formatLegendPercentage"];
const baseInputConfig = inputConfig.filter((c) => !FN_PROP_IDS.includes(c.id));

const PieChartPreview: PreviewComponent = ({ data }) => {
  const {
    size,
    variant,
    legend,
    showLegendValues,
    showVerticalLegendPercentage,
    hideCentralValue,
    tooltip,
    maxLegendItems,
    maxSlices,
    centerValue,
    centerUnit,
    centerUnitPosition,
    formatLegendLabel,
    formatLegendValue,
    formatLegendPercentage,
    ...rest
  } = data;
  const formatLegendLabelFn = RENDER_LEGEND_LABEL_MAP[formatLegendLabel as string];
  const formatLegendValueFn = FORMAT_LEGEND_VALUE_MAP[formatLegendValue as string];
  const formatLegendPercentageFn = FORMAT_LEGEND_PERCENTAGE_MAP[formatLegendPercentage as string];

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
        maxLegendItems={maxLegendItems !== undefined && maxLegendItems !== "" ? Math.max(0, Number(maxLegendItems)) : undefined}
        maxSlices={maxSlices !== undefined && maxSlices !== "" ? Math.max(0, Number(maxSlices)) : undefined}
        centerValue={centerValue !== "" ? (centerValue as string) : undefined}
        centerUnit={centerUnit !== "" ? (centerUnit as string) : undefined}
        centerUnitPosition={centerUnitPosition as "prefix" | "suffix"}
        formatLegendLabel={formatLegendLabelFn}
        formatLegendValue={formatLegendValueFn}
        formatLegendPercentage={formatLegendPercentageFn}
        {...removeEmptyProps(rest)}
      />
    </Box>
  );
};

const LEGEND_LABEL_SNIPPETS: Record<string, string> = {
  uppercase: `formatLegendLabel={({ item }) => item.name.toUpperCase()}`,
  "with-index": "formatLegendLabel={({ item, index }) => `#${index + 1} ${item.name}`}",
};

const FORMAT_VALUE_SNIPPETS: Record<string, string> = {
  abbreviated: "formatLegendValue={({ item }) => item.value >= 1000 ? `${(item.value / 1000).toFixed(1)}k` : String(item.value)}",
  "with-unit": "formatLegendValue={({ item }) => `${item.value.toLocaleString()} ${item.unit ?? ''}`}",
};

const FORMAT_PCT_SNIPPETS: Record<string, string> = {
  "one-decimal": `formatLegendPercentage={({ item, total }) => ((item.value / total) * 100).toFixed(1)}`,
  hidden: `formatLegendPercentage={() => null}`,
};

const generateSnippet: CodeSnippetFunction = (data) => {
  // Destructure fn-preset keys so they're excluded from getPropsMapping serialization
  const { formatLegendLabel, formatLegendValue, formatLegendPercentage, ...baseData } = data as Record<string, unknown>;

  const fnSnippets = [
    LEGEND_LABEL_SNIPPETS[formatLegendLabel as string] ?? "",
    FORMAT_VALUE_SNIPPETS[formatLegendValue as string] ?? "",
    FORMAT_PCT_SNIPPETS[formatLegendPercentage as string] ?? "",
  ].filter(Boolean);

  const autoProps = getPropsToString(getPropsMapping(baseData as Parameters<typeof getPropsMapping>[0], baseInputConfig), { join: "\n    " });
  const allProps = [autoProps, ...fnSnippets].filter(Boolean).join("\n    ");

  return `<PieChart
    data={[
        { name: "Electric Grid", value: 5520, unit: "kWh" },
        { name: "Solar Panels", value: 3000, unit: "kWh" },
        { name: "xStorage", value: 1920, unit: "kWh" },
        { name: "EV Chargers", value: 1200, unit: "kWh" },
        { name: "Other Loads", value: 360, unit: "kWh" },
    ]}
    ${allProps}
/>`
    .replace(/^\s*$(?:\r\n?|\n)/gm, "")
    .replace(/(?:^|)( {4}|\t)/gm, "    ");
};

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
