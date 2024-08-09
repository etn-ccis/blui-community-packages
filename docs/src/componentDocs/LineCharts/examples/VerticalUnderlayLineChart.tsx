import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { VerticalUnderlayLineChartExample } from './VerticalUnderlayLineChartExample';

const codeSnippet = `<Linechart data={data} thresholdOne={7000} thresholdTwo={8500} lines={[{ dataKey: 'Battery', stroke: '#0088f2' }, { dataKey: 'EV Charger', stroke: '#f0cb2f' }, { dataKey: 'Battery1', stroke: '#f47721' }]}/>`;

export const VerticalUnderlayLineChart = (): JSX.Element => (
    <Box>
        <VerticalUnderlayLineChartExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueExample.tsx"
        />
    </Box>
);
