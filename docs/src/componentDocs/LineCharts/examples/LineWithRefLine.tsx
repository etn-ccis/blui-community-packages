import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineWithRefLineExample } from "./LineWithRefLineExample";

const codeSnippet = `<LineWithFullConfig
    data={data}
    lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
    ]}
    xAxisKey="name"
    xRefLineValue="Fri"
    yRefLineValue={5000}
    xRefLabelText="XrefLine"
    yRefLabelText="YrefLine"
    xRefLineStyle="chip"
    yRefLineStyle="chip"
    legendType="standard"
    yAxisUnit="W"
    dots={true}
/>`;

export const LineWithRefLine = (): JSX.Element => (
  <Box>
    <LineWithRefLineExample />
    <Box sx={{ pb: 2 }}>
      Key properties include <code>xRefLabelText</code> and{" "}
      <code>yRefLabelText</code> for labeling the reference lines,{" "}
      <code>xRefLineValue</code> and <code>yRefLineValue</code> for specifying
      their positions, and <code>xRefLineStyle</code> and{" "}
      <code>yRefLineStyle</code> to define their styles (e.g., "text" or
      "chip").
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/chartCode/LineWithFullConfig.jsx"
    />
  </Box>
);
