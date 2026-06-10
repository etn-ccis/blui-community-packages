import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { GaugeWithArrowExample } from "./GaugeWithArrowExample";

const codeSnippet = `import { GaugeChart } from "@blui-community/bl-charts-components";

<GaugeChart 
  value={83452} 
  max={111270}
  unit="kW"
  width={322}
  height={177}
  color="#005EB8"
  trackColor="#E0E0E0"
  showValue={true}
/>`;

export const GaugeWithArrow = (): JSX.Element => (
  <Box>
    <GaugeWithArrowExample />
    <Box sx={{ pb: 2 }}>
      The Gauge Chart component displays a value on a semi-circular arc. It
      shows the current value as a filled portion of the arc, with the value and
      unit displayed in the center. Customize the colors, size, and value range.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="3-11" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/GaugeWithArrowExample.tsx"
    />
  </Box>
);
