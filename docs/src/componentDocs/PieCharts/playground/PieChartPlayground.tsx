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
import { PieChart } from '../../../../node_modules/@blui-community/bl-charts-components/src/core/PieChart';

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
            <PieChart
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
    `<PieChart
    data={[
        { name: "Group A", value: 2400, color: COLOR[0] },
        { name: "Group B", value: 4567, color: COLOR[1] },
        { name: "Group C", value: 1398, color: COLOR[2] },
        { name: "Group D", value: 2600, color: COLOR[3] },
        { name: "Group E", value: 3908, color: COLOR[4] },
    ]}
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
            '& .mediumAxis': {
                maxWidth: '500px'
            },
            '& .smallAxis': {
                maxWidth: '400px'
            },
            '& .mediumAxis, & .largeAxis, & .smallAxis': {
                margin: 'auto',
            }
        }}
    >
        <Playground inputConfig={inputConfig} codeSnippet={generateSnippet} previewComponent={PieChartPreview} />
    </Box>
);
