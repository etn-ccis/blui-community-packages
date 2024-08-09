import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { HorizontalUnderlayLineChartExample } from './HorizontalUnderlayLineChartExample';

const codeSnippet =
`<Linechart
    ...
    thresholdOne={7000} 
    thresholdTwo={8500} 
    lines={[
        { dataKey: 'Battery', stroke: '#0088f2' }, 
        { dataKey: 'EV Charger', stroke: '#f0cb2f' }, 
        { dataKey: 'Battery1', stroke: '#f47721' }
    ]}
/>`;

export const HorizontalUnderlayLineChart = (): JSX.Element => (
    <Box>
        <HorizontalUnderlayLineChartExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueExample.tsx"
        />
    </Box>
);
