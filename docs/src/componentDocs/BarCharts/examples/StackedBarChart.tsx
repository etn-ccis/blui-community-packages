import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { StackedBarChartExample } from './StackedBarChartExample';

const codeSnippet = 
`<Barchart 
    ...
    bars={[
        {dataKey: 'Battery', stroke: '#0088f2', stackId: 'a' }, 
        { dataKey: 'EV Charger', stroke: '#f0cb2f', stackId: 'a' }
    ]}
/>`;

export const StackedBarChart = (): JSX.Element => (
    <Box>
        <StackedBarChartExample />
        <Box sx={{ pb: 2}}>
            In contrast to what we did prior, the main point of focus for the Stacked Bar Chart is maintaining <b>identical stackId's</b> across the bars. For instance, both the Battery and the EV Charger bar are assigned the stackId 'a'.
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueUnitsSpacingExample.tsx"
        />
    </Box>
);
