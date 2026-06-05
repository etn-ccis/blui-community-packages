import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock } from "../../../shared";

const codeSnippet = `// Simple gauge data
const value = 75;
const min = 0;
const max = 100;

// Gauge with thresholds
const thresholds = [
  { from: 0, to: 30, color: '#f44336' },    // Red - Low
  { from: 30, to: 70, color: '#ff9800' },   // Orange - Medium
  { from: 70, to: 100, color: '#4caf50' },  // Green - High
];`;

export const DataGaugeChart = (): JSX.Element => (
  <Box>
    <CodeBlock code={codeSnippet} language="jsx" width="80%" />
  </Box>
);
