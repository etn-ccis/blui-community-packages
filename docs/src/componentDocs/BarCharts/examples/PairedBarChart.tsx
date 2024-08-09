import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { PairedBarChartExample } from './PairedBarChartExample';

const codeSnippet = 
`<Barchart
    ...
    bars={[
        {dataKey: 'Battery', stroke: '#0088f2', stackId: 'a'}, 
        {dataKey: 'EV Charger', stroke: '#f0cb2f', stackId: 'b'}
    ]}
/>`;

export const PairedBarChart = (): JSX.Element => (
    <Box>
        <PairedBarChartExample />
        <Box sx={{ pb: 2}}>
            In this version, it's crucial to highlight that each bar in the barchart has a <b>unique stackId</b>. For instance, the Battery bar is assigned the stackId 'a', while the EV Charger bar is assigned the stackId 'b':
        </Box>
        <CodeBlock code={codeSnippet} language="jsx"/>
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueUnitsSpacingExample.tsx"
        />
    </Box>
);
