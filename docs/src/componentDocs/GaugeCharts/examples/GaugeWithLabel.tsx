import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { GaugeWithLabelExample } from "./GaugeWithLabelExample";

const codeSnippet = `<GuageChart
    value={83452}
    max={115000}
    unit="kW"
    color="#005EB8"
    label="HEALTHY"
    labelBackgroundColor="#2CA618"
    startAngle={225}
    endAngle={-45}
    height={280}
    centerY="55%"
/>`;

export const GaugeWithLabel = (): JSX.Element => (
  <Box>
    <GaugeWithLabelExample />
    <Box sx={{ pb: 2 }}>
      Use the <code>label</code> prop to display a tag above the value. Customize
      the label appearance with <code>labelBackgroundColor</code> and{" "}
      <code>labelFontColor</code> props.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="6" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/GaugeWithLabelExample.tsx"
    />
  </Box>
);
