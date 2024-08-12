import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';

const codeSnippet = 
`export const data = [                      export const data2 = {  
 {                                              fields: [
   name: 'Mon',                                   {
   Battery: 4000,                                   id: '12345678-1234-1234-0000-123456789001',
   'EV Charger': 2400,                              dataUnit: 'kW',
   Battery1: 2400,                                  name: 'Battery',
   'EV Charger1': -1000,                            dataType: 'storage',
 },                                                 aggregate: '9.0',
 {                                                  step: '5_min',
   name: 'Tue',                                     measured: [
   Battery: 3000,                                     {
   'EV Charger': 1398,                                  x: 1640995210,
   Battery1: 2210,                                      y: 0.7206697555972708,
   'EV Charger1': -2000,                              },
 },                                                   // ...
 ...                                                ],
]                                                   forecast: [
                                                      {
                                                        x: 1641037510,
                                                        y: 3.03,
                                                      },
                                                      // ...
                                                    ]
                                                  },
                                                  ... // More ID's
                                                ]
                                              }
`;
export const DataLineChart = (): JSX.Element => (
    <Box >
        <CodeBlock code={codeSnippet} language="jsx" width='90%' />
    </Box>
);
