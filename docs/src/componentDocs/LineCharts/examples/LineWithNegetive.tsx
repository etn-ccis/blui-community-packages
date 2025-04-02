import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineWithNegativeExample } from "./LineWithNegetiveExample";

const codeSnippet = `<LineChart
    data={data}
    xAxisKey="name"
    lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger1", stroke: "#f0cb2f" },
    ]}
    legendType="standard"
    yAxisUnit="W"
    legend={true}
    tooltipType="single"
    dots={true}
/>`;

export const LineWithNegative = (): JSX.Element => (
  <Box>
    <LineWithNegativeExample />
    <Box sx={{ pb: 2 }}>
      In the example below, we use the EV Charger1 dataset, which contains all
      negative values, instead of the previously used EV Charger dataset.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="3-7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/LineWithNegativeExample.tsx"
    />
  </Box>
);
