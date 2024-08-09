import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { RefLineBarChartExample } from './RefLineBarChartExample';

const codeSnippet =
`<Barchart
    ...
    bars={[{ dataKey: 'Battery', stroke: '#0088f2' }]}
    xRefLabelText='XrefLine'
    yRefLabelText='YrefLine'
    xRefLineValue='Fri'
    yRefLineValue='500'
/>`;

export const RefLineBarChart = (): JSX.Element => (
    <Box>
        <RefLineBarChartExample />
        <Box sx={{ pb: 2}}>
            For this variant, the key properties to focus on here are the <b>xRefLabelText</b>, <b>yRefLabelText</b>, <b>xRefLineValue</b>, and the <b>yRefLineValue</b>. The xRefLineValue corresponds to the name property in our dataset, while the yRefLineValue indicates the reference for that value.
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueUnitsSpacingExample.tsx"
        />
    </Box>
);
