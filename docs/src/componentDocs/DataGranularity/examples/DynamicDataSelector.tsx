import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { DynamicDataSelectorExample } from '../examples/DynamicDataSelectorExample';

const codeSnippet = `<TimeSelector graphWidth={900}/>`;

export const DynamicDataSelector = (): JSX.Element => (
    <Box>
        <DynamicDataSelector />
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/ChannelValue/examples/ChannelValueExample.tsx"
        />
    </Box>
);
