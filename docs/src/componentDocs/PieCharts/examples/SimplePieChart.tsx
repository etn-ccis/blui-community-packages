import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { SimplePieChartExample } from './SimplePieChartExample';

const codeSnippet = `<Piechart data={data}/>`;

export const SimplePieChart = (): JSX.Element => (
    <Box>
        <SimplePieChartExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueExample.tsx"
        />
    </Box>
);
