import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { PredictiveFullConfigLineChartExample } from "./PredictiveFullConfigLineChartExample";

const codeSnippet = `<LineWithFullConfigPrediction 
    data={data.fields}
    lines={[
      {
        dataKey: "Battery",
        dataKey1: "measured",
        dataKey2: "forecast",
        dataLabel1: "BatteryMeasured",
        dataLabel2: "BatteryPredicted",
        stroke: "#f47721",
      },
      {
        dataKey: "EDF",
        dataKey1: "measured",
        dataKey2: "forecast",
        dataLabel1: "EDFMeasured",
        dataLabel2: "EDFPredicted",
        stroke: "#39b620",
      },
    ]}
    xRefLineValue={1641054610}
    xRefLabelText="XrefLine"
    xRefLineStyle="chip"
    underlays="horizontal"
    underlayLine={true}
    legendType="interactive"
    tooltipType="single"
    xAxisKey="x"
    yAxisKey="y"
    yAxisUnit="W"
    dots={false}
/>`;

export const PredictiveFullConfigLineChart = (): JSX.Element => (
  <Box>
    <PredictiveFullConfigLineChartExample />
    <Box sx={{ pb: 2 }}>
      The Predictive Full Configuration Line Chart combines all the features of
      BrightLayer Charts, specifically designed for datasets with predictions.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/chartCode/LineWithFullConfigPrediction.jsx"
    />
  </Box>
);
