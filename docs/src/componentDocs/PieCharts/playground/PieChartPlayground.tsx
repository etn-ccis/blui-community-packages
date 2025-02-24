import React from 'react';
import Box from '@mui/material/Box';
import {
    InputConfig,
    PreviewComponent,
    CodeSnippetFunction,
    getPropsToString,
    getPropsMapping,
    Playground,
} from '@brightlayer-ui/react-doc-components';
import { removeEmptyProps } from '../../../utils';
import { data as chartData } from "../../data/PieChartData";
import { PiechartFullConfig } from '@blui-community/bl-charts-components';

const inputConfig: InputConfig = [
    {
        id: 'legend',
        type: 'boolean',
        initialValue: true,
        typeLabel: 'boolean',
        description: 'Show the legend of chart',
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'donut',
        type: 'boolean',
        initialValue: true,
        typeLabel: 'boolean',
        description: 'Show the donut',
        required: false,
        defaultValue: false,
        category: 'Optional Props',
    },
    {
        id: 'size',
        type: 'select',
        typeLabel: `'small', 'medium', 'large'`,
        description: 'Size of pie chart',
        required: true,
        initialValue: 'medium',
        options: [
            { label: 'small', value: 'small' },
            { label: 'medium', value: 'medium' },
            { label: 'large', value: 'large' },
        ],
        defaultValue: 'large',
        category: 'Optional Props',
    },
];

const PieChartPreview: PreviewComponent =({data}) => {
    const { size, donut, legend, ...rest } = data;
    return (
        <Box sx={{alignItems: 'center'}}>
            <PiechartFullConfig
                data={chartData}
                size={size}
                donut={donut}
                legend={legend}
                {...removeEmptyProps(rest)} 
            />
        </Box>
    );
};

const generateSnippet: CodeSnippetFunction = (data) =>
    `<PieChartFullConfig 
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: '\n\t' })}
/>`
        .replace(/^\s*$(?:\r\n?|\n)/gm, '')
        .replace(/(?:^|)( {4}|\t)/gm, '    ');

export const PieChartPlaygroundComponent = (): JSX.Element => (
    <Box
        sx={{
            width: '100%',
            height: { xs: 'calc(100vh - 105px)', sm: 'calc(100vh - 113px)' },
        }}
    >
        <Playground inputConfig={inputConfig} codeSnippet={generateSnippet} previewComponent={PieChartPreview} />
    </Box>
);
