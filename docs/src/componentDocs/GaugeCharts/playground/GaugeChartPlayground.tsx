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
import { GaugeChart } from "@blui-community/bl-charts-components";

const inputConfig: InputConfig = [
  {
    id: "value",
    type: "number",
    minValue: 0,
    maxValue: 100,
    valueStep: 1,
    initialValue: 93,
    typeLabel: "number",
    description: "The current value to display on the gauge",
    required: true,
    category: "Required Props",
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
    id: "belowValue",
    type: "string",
    initialValue: "",
    typeLabel: "React.ReactNode",
    description: "Custom content rendered below the value",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "min",
    type: "number",
    minValue: 0,
    maxValue: 100,
    valueStep: 1,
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
    minValue: 1,
    maxValue: 100,
    valueStep: 1,
    initialValue: 100,
    typeLabel: "number",
    description: "The maximum value of the gauge",
    required: false,
    defaultValue: 100,
    category: "Optional Props",
  },
  {
    id: "width",
    type: "number",
    minValue: 120,
    maxValue: 1200,
    valueStep: 10,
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
    minValue: 120,
    maxValue: 1200,
    valueStep: 10,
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
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "unitFontSize",
    type: "string",
    initialValue: "20px",
    typeLabel: "string",
    description: "Font size for the unit",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "arcThickness",
    type: "number",
    minValue: 1,
    maxValue: 80,
    valueStep: 1,
    initialValue: 18,
    typeLabel: "number",
    description: "Thickness of the gauge arc in pixels",
    required: false,
    defaultValue: 18,
    category: "Optional Props",
  },
  {
    id: "startAngle",
    type: "number",
    minValue: -360,
    maxValue: 360,
    valueStep: 1,
    initialValue: 180,
    typeLabel: "number",
    description: "Start angle of the arc in degrees",
    required: false,
    defaultValue: 180,
    category: "Optional Props",
  },
  {
    id: "endAngle",
    type: "number",
    minValue: -360,
    maxValue: 360,
    valueStep: 1,
    initialValue: 0,
    typeLabel: "number",
    description: "End angle of the arc in degrees",
    required: false,
    defaultValue: 0,
    category: "Optional Props",
  },
  {
    id: "centerY",
    type: "string",
    initialValue: "100%",
    typeLabel: "string",
    description: "Vertical position of the arc center as percentage",
    required: false,
    defaultValue: "100%",
    category: "Optional Props",
  },
  {
    id: "centerX",
    type: "string",
    initialValue: "50%",
    typeLabel: "string",
    description: "Horizontal position of the arc center as percentage",
    required: false,
    defaultValue: "50%",
    category: "Optional Props",
  },
  {
    id: "aboveValue",
    type: "string",
    initialValue: "",
    typeLabel: "React.ReactNode",
    description: "Custom content rendered above the value",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
  {
    id: "tooltipText",
    type: "string",
    initialValue: "",
    typeLabel: "React.ReactNode",
    description: "Tooltip content shown when hovering the info icon",
    required: false,
    defaultValue: "",
    category: "Optional Props",
  },
];

const GaugePreview: PreviewComponent = ({ data }) => {
  const {
    value,
    min = 0,
    max = 100,
    unit,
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
      sx={{
        alignItems: "center",
        display: "flex",
        justifyContent: "center",
        height: "100%",
      }}
    >
      <GaugeChart
        value={value as number}
        min={min as number | undefined}
        max={max as number | undefined}
        unit={unit as string | undefined}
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
  `<GaugeChart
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
