import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { SimpleBarChartExample } from './SimpleBarChartExample';

const codeSnippet =
`<Barchart
    data={data}
    xAxisKey='name'
    bars={[{ dataKey: 'Battery', stroke: '#0088f2' }]}
/>`;

export const SimpleBarChart = (): JSX.Element => (
    <Box>
        <SimpleBarChartExample />
        <Box sx={{ pb: 2}}>
            In the Simple Bar Chart, it's essential to correctly specify the required props such as <b>xAxisKey</b> and <b>bars</b>. From our example dataset, the xAxisKey is set as 'name', and the bars prop (an array of objects) is defined accordingly.
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" dataLine="3-4"  />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueExample.tsx"
        />
    </Box>
);
