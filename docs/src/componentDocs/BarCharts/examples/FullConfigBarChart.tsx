import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { FullConfigBarChartExample } from './FullConfigBarChartExample';

const codeSnippet = 
`<Barchart 
    data={data}
    bars={[
        { dataKey: 'Battery', stroke: '#0088f2', stackId: 'a' }, 
        { dataKey: 'EV Charger', stroke: '#f0cb2f', stackId: 'b' }
    ]} 
    xAxisKey='name'
    yRefLabelText='YrefLine'
    xRefLabelText='XrefLine'
    xRefLineValue='Fri'
    yRefLineValue='500'
    yAxisUnit='W' 
/>`;

export const FullConfigBarChart = (): JSX.Element => (
    <Box>
        <FullConfigBarChartExample />
        <Box sx={{ pb: 2}}>
            In the Simple Bar Chart, it's essential to correctly specify the required props such as <b>xAxisKey</b> and <b>bars</b>. From our example dataset, the xAxisKey is set as 'name', and the bars prop (an array of objects) is defined accordingly.
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueUnitsSpacingExample.tsx"
        />
    </Box>
);
