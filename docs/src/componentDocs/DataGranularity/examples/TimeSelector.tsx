import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { TimeSelectorExample } from './TimeSelectorExample';

const codeSnippet = `<TimeSelector graphWidth={900}/>`;

export const TimeSelector = (): JSX.Element => (
    <Box>
        <TimeSelectorExample />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueExample.tsx"
        />
    </Box>
);
