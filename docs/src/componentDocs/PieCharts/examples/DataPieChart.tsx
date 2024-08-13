import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';

const codeSnippet = 
`const COLOR = ['#0088f2', ' #39b620', ' #f0cb2f', '#f47721', '#983fef'];

export const data = [
  { name: 'Group A', value: 2400, color: COLOR[0] },
  { name: 'Group B', value: 4567, color: COLOR[1] },
  { name: 'Group C', value: 1398, color: COLOR[2] },
  { name: 'Group D', value: 2600, color: COLOR[3] },
  { name: 'Group E', value: 3908, color: COLOR[4] },
];`;

export const DataPieChart = (): JSX.Element => (
    <Box >
        <CodeBlock code={codeSnippet} language="jsx" width="80%"/>
        {/* <CodeBlock code={codeSnippet} language="jsx" /> */}
    </Box>
);
