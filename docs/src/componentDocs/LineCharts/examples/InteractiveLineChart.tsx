import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { InteractiveLineChartExample } from './InteractiveLineChartExample';

const codeSnippet = `<Linechart data={data} lines={[{ dataKey: 'Battery', stroke: '#0088f2' }]}/>`;

export const InteractiveLineChart = (): JSX.Element => (
    <Box>
        <InteractiveLineChartExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueExample.tsx"
        />
    </Box>
);
