import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { SimplePieChartExample } from './SimplePieChartExample';

const codeSnippet = 
`<Piechart 
    data={data}
    donut={false}
/>`;

export const SimplePieChart = (): JSX.Element => (
    <Box>
        <SimplePieChartExample />
        <Box sx={{ pb: 2}}>
            The simple pie chart has all the basic functionalities as well as a donut variant that is configurable through the function props.
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" dataLine='3'/>
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/PieCharts/chartCode/Piechart.jsx"
        />
    </Box>
);
