import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { PredictiveFullConfigLineChartExample} from './PredictiveFullConfigLineChartExample';

const codeSnippet = `<Linechart data={data} lines={[{ dataKey: 'Battery', stroke: '#0088f2' }, { dataKey: 'EV Charger', stroke: '#f0cb2f' }]}/>`;

export const PredictiveFullConfigLineChart = (): JSX.Element => (
    <Box>
        <PredictiveFullConfigLineChartExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueExample.tsx"
        />
    </Box>
);
