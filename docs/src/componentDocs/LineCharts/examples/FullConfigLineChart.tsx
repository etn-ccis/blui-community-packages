import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { FullConfigLineChartExample } from "./FullConfigLineChartExample";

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
    legendType="interactive"
    underlays="horizontal"
    tooltipType="multi"
    yAxisUnit="W"
    dots={true}
/>`;

export const FullConfigLineChart = (): JSX.Element => (
  <Box>
    <FullConfigLineChartExample />
    <Box sx={{ pb: 2 }}>
      To display all the variants we've developed so far, we present the
      comprehensive configuration line chart, which includes the following
      adjustable properties:
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/chartCode/LineWithFullConfig.jsx"
    />
  </Box>
);
