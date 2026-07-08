import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock } from "../../../shared";

const codeSnippet = `export const data = [
    {
      name: 'Mon',
      Battery: 4000,
      'EV Charger': 2400,
      Battery1: 2400,
      'EV Charger1': -1000,
    },
    {
      name: 'Tue',
      Battery: 3000,
      'EV Charger': 1398,
      Battery1: 2210,
      'EV Charger1': -2000,
    },
    // ...
]`;

const codeSnippet2 = `export const dataPredictive = {  
  fields: [
    {
      id: '12345678-1234-1234-0000-123456789001',
      dataUnit: 'kW',
      name: 'Battery',
      dataType: 'storage',
      aggregate: '9.0',
      step: '5_min',
      measured: [
        {
          x: 1640995210,
          y: 0.7206697555972708,
        },
        // ...
      ],
      forecast: [
        {
          x: 1641037510,
          y: 3.03,
        },
      ]
      // ...
    },
    // ... More IDs
  ]
},
`;

export const DataLineChart = (): JSX.Element => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignContent: "center",
      gap: "12%",
      overflowY: "auto",
      maxHeight: "450px",
    }}
  >
    <CodeBlock code={codeSnippet} language="jsx" width="35%" />
    <CodeBlock code={codeSnippet2} language="jsx" width="55%" />
  </Box>
);
