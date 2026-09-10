import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { VerticalUnderlayExample } from "./VerticalUnderlayExample";

const codeSnippet = `<BarChart
  size="large"
  data={data}
  xAxisKey="name"
  yAxisUnit="W"
  orientation="vertical"
  bars={[{ dataKey: "Battery" }]}
  underlay={
    <ChartUnderlay
      orientation="vertical"
      thresholdsWithIcons={[
        {
          value: "04:00",
          color: "rgba(85, 144, 239, 0.10)",
          icon: <NightlightRound fontSize="small" />,
          iconColor: "rgba(0, 94, 184, 1)",
        },
        {
          value: "10:00",
          color: "rgba(242, 183, 65, 0.10)",
          icon: <WbSunny fontSize="small" />,
          iconColor: "#F0A920",
        },
        {
          value: "15:00",
          color: "rgba(85, 144, 239, 0.10)",
          icon: <NightlightRound fontSize="small" />,
          iconColor: "rgba(0, 94, 184, 1)",
        },
      ]}
    />
  }
  tooltip
/>`;

export const VerticalUnderlay = (): JSX.Element => (
  <Box>
    <VerticalUnderlayExample />
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/DataGranularity/examples/VerticalUnderlayExample.tsx"
    />
  </Box>
);
