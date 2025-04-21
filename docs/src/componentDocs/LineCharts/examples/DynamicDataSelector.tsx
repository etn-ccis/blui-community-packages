import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { DynamicDataLineChartExample } from "../../LineCharts/examples/DynamicDataLineChartExample";

const codeSnippet = `<DataManipulation
    data={data}
    lines={[{ dataKey: 'avg',  stroke: '#0088f2' }]}
    xAxisKey='timestamp'
    graphWidth={900}
    graphHeight={500}
    dots={false}
/>`;

export const DynamicDataSelector = (): JSX.Element => (
  <Box>
    <DynamicDataLineChartExample />
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/DataGranularity/examples/DataManipulationExample.tsx"
    />
  </Box>
);
