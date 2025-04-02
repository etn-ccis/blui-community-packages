import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { InteractiveLineChartExample } from "./InteractiveLineChartExample";

const codeSnippet = `<LineWithCustomLegend
    data={data}
    xAxisKey="name"
    lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
    ]}
    legendType="interactive"
    yAxisUnit="W"
    dots={true}
/>`;

export const InteractiveLineChart = (): JSX.Element => (
  <Box>
    <InteractiveLineChartExample />
    <Box sx={{ pb: 2 }}>
      In this variant, the key difference is that the <code>legendType</code>{" "}
      prop is set to <code>interactive</code>, enabling users to toggle the
      visibility of individual lines directly from the legend.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="1,7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/chartCode/LineWithCustomLegend.jsx"
    />
  </Box>
);
