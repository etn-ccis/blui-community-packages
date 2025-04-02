import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { VerticalUnderlayLineChartExample } from "./VerticalUnderlayLineChartExample";

const codeSnippet = `<LineWithVerticalUnderlay
    data={data}
    lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
    ]}
    xAxisKey="name"    
    underlays="vertical"
    startOfRange="Wed"
    endOfRange="Sat"
    legendType="standard"
    yAxisUnit="W"
    dots={true}
/>`;

export const VerticalUnderlayLineChart = (): JSX.Element => (
  <Box>
    <VerticalUnderlayLineChartExample />
    <Box sx={{ pb: 2 }}>
      Similar to our previous work with the horizontal underlay, all properties
      remain unchanged except for the function name.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="1" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/chartCode/LineWithVerticalUnderlay.jsx"
    />
  </Box>
);
