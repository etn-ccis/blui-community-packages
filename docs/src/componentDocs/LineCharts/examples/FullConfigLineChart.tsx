import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { FullConfigLineChartExample } from './FullConfigLineChartExample';

const codeSnippet = `<Linechart data={data} lines={[{ dataKey: 'Battery', stroke: '#0088f2' }, { dataKey: 'EV Charger', stroke: '#f0cb2f' }]}/>`;

export const FullConfigLineChart = (): JSX.Element => (
    <Box>
        <FullConfigLineChartExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueExample.tsx"
        />
    </Box>
);
