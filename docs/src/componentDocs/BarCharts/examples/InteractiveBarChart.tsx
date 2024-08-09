import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { InteractiveBarChartExample } from './InteractiveBarChartExample';

const codeSnippet = `<Barchart data={data} bars={[{ dataKey: 'Battery', stroke: '#0088f2', stackId: 'a' }, { dataKey: 'EV Charger', stroke: '#f0cb2f', stackId: 'b' }]}/>`;

export const InteractiveBarChart = (): JSX.Element => (
    <Box>
        <InteractiveBarChartExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueUnitsSpacingExample.tsx"
        />
    </Box>
);
