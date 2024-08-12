import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { RefLineBarChartExample } from './RefLineBarChartExample';

const codeSnippet =
`<BarchartRefLine
    ...
    bars={[{ dataKey: 'Battery', stroke: '#0088f2' }]}
    xRefLabelText='XrefLine'
    yRefLabelText='YrefLine'
    xRefLineValue='Fri'
    yRefLineValue='500'
/>`;

export const RefLineBarChart = (): JSX.Element => (
    <Box>
        <RefLineBarChartExample />
        <Box sx={{ pb: 2}}>
            Alongside the renaming of the function, the key properties to focus on here are the <b>xRefLabelText</b>, <b>yRefLabelText</b>, <b>xRefLineValue</b>, and the <b>yRefLineValue</b>. The xRefLineValue corresponds to the name property in our dataset, while the yRefLineValue indicates the reference for that value.
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" dataLine="1,3-7"/>
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/BarCharts/chartCode/BarchartRefLine.jsx"
        />
    </Box>
);
