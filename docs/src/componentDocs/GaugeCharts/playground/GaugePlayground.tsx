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
import { GuageChart } from "@blui-community/bl-charts-components";

const inputConfig: InputConfig = [
  {
    id: "value",
    type: "number",
    initialValue: 83452,
    typeLabel: "number",
    description: "The current value to display on the gauge",
    required: true,
    category: "Required Props",
  },
  {
    id: "min",
    type: "number",
    initialValue: 0,
    typeLabel: "number",
    description: "The minimum value of the gauge",
    required: false,
    defaultValue: 0,
    category: "Optional Props",
  },
  {
    id: "max",
    type: "number",
    initialValue: 111270,
    typeLabel: "number",
    description: "The maximum value of the gauge",
    required: false,
    defaultValue: 100,
    category: "Optional Props",
  },
  {
    id: "unit",
    type: "string",
    initialValue: "kW",
    typeLabel: "string",
    description: "The unit to display after the value",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "subtitle",
    type: "string",
    initialValue: "Subtitle",
    typeLabel: "ReactNode",
    description: "Subtitle text displayed at the bottom center of the arc",
    required: false,
    category: "Optional Props",
  },
  {
    id: "width",
    type: "number",
    initialValue: 322,
    typeLabel: "number",
    description: "Width of the gauge chart in pixels",
    required: false,
    defaultValue: 322,
    category: "Optional Props",
  },
  {
    id: "height",
    type: "number",
    initialValue: 177,
    typeLabel: "number",
    description: "Height of the gauge chart in pixels",
    required: false,
    defaultValue: 177,
    category: "Optional Props",
  },
  {
    id: "color",
    type: "color",
    initialValue: "#005EB8",
    typeLabel: "string",
    description: "The color of the gauge fill",
    required: false,
    defaultValue: "#005EB8",
    category: "Optional Props",
  },
  {
    id: "trackColor",
    type: "color",
    initialValue: "#E0E0E0",
    typeLabel: "string",
    description: "The color of the gauge background track",
    required: false,
    defaultValue: "#E0E0E0",
    category: "Optional Props",
  },
  {
    id: "showValue",
    type: "boolean",
    initialValue: true,
    typeLabel: "boolean",
    description: "Whether to show the value text in the center",
    required: false,
    defaultValue: true,
    category: "Optional Props",
  },
  {
    id: "valueFontSize",
    type: "string",
    initialValue: "34px",
    typeLabel: "string",
    description: "Font size for the value",
    required: false,
    defaultValue: "34px",
    category: "Optional Props",
  },
  {
    id: "unitFontSize",
    type: "string",
    initialValue: "20px",
    typeLabel: "string",
    description: "Font size for the unit",
    required: false,
    defaultValue: "20px",
    category: "Optional Props",
  },
];

const GaugePreview: PreviewComponent = ({ data }) => {
  const {
    value,
    min,
    max,
    unit,
    subtitle,
    width,
    height,
    color,
    trackColor,
    showValue,
    valueFontSize,
    unitFontSize,
    ...rest
  } = data;
  return (
    <Box
      sx={{ alignItems: "center", display: "flex", justifyContent: "center" }}
    >
      <GuageChart
        value={value as number}
        min={min as number | undefined}
        max={max as number | undefined}
        unit={unit as string | undefined}
        subtitle={subtitle as React.ReactNode}
        width={width as number | undefined}
        height={height as number | undefined}
        color={color as string | undefined}
        trackColor={trackColor as string | undefined}
        showValue={showValue as boolean | undefined}
        valueFontSize={valueFontSize as string | undefined}
        unitFontSize={unitFontSize as string | undefined}
        {...removeEmptyProps(rest)}
      />
    </Box>
  );
};

const generateSnippet: CodeSnippetFunction = (data) =>
  `<GuageChart
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: "\n\t" })}
/>`
    .replace(/^\s*$(?:\r\n?|\n)/gm, "")
    .replace(/(?:^|)( {4}|\t)/gm, "    ");

export const GaugePlaygroundComponent = (): JSX.Element => (
  <Box
    sx={{
      width: "100%",
      height: { xs: "calc(100vh - 105px)", sm: "calc(100vh - 113px)" },
    }}
  >
    <Playground
      inputConfig={inputConfig}
      codeSnippet={generateSnippet}
      previewComponent={GaugePreview}
    />
  </Box>
);
