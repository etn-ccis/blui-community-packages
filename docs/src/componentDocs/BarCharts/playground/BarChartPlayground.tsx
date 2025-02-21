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
import { data as chartData } from "../../data/data";
import { BarchartFullConfig } from '@blui-community/bl-charts-components';

const inputConfig: InputConfig = [
    // Required Props
    {
        id: 'legend',
        type: 'boolean',
        initialValue: true,
        typeLabel: 'boolean',
        description: 'Show the legend of chart',
        required: false,
        defaultValue: false,
        category: 'Required Props',
    },
    {
        id: 'tooltip',
        type: 'boolean',
        initialValue: true,
        typeLabel: 'boolean',
        description: 'Show the tooltip',
        required: false,
        defaultValue: false,
        category: 'Required Props',
    },
    {
        id: 'size',
        type: 'select',
        typeLabel: `'small', 'medium', 'large'`,
        description: 'Size of bar chart',
        required: true,
        initialValue: 'medium',
        options: [
            { label: 'small', value: 'small' },
            { label: 'medium', value: 'medium' },
            { label: 'large', value: 'large' },
        ],
        defaultValue: 'large',
        category: 'Required Props',
    },
    {
        id: 'xRefLineValue',
        type: 'select',
        typeLabel: `'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'`,
        description: 'x ref line value',
        required: true,
        initialValue: 'large',
        options: [
            { label: 'Mon', value: 'Mon' },
            { label: 'Tue', value: 'Tue' },
            { label: 'Wed', value: 'Wed' },
            { label: 'Thu', value: 'Thu' },
            { label: 'Fri', value: 'Fri' },
            { label: 'Sat', value: 'Sat' },
            { label: 'Sun', value: 'Sun' },
        ],
        category: 'Required Props',
    },
    {
        id: 'yRefLineValue',
        type: 'number',
        typeLabel: `number`,
        description: 'y ref line value',
        required: false,
        minValue: 0,
        maxValue: 4000,
        valueStep: 1000,
        defaultValue: 'inherit',
        category: 'Required Props',
    },
    {
        id: 'yRefLabelText',
        label: 'yRefLabelText',
        type: 'string',
        typeLabel: 'string',
        description: 'The y Ref Label Text',
        required: false,
        defaultValue: 'inherit',
        category: 'Required Props',
    },
    {
        id: 'xRefLabelText',
        label: 'xRefLabelText',
        type: 'string',
        typeLabel: 'string',
        description: 'The x Ref Label Text',
        required: false,
        defaultValue: 'inherit',
        category: 'Required Props',
    },
    {
        id: 'yRefLineStyle',
        type: 'select',
        typeLabel: `'text', 'chip'`,
        description: 'The y Ref line style',
        required: true,
        options: [
            { label: 'text', value: 'text' },
            { label: 'chip', value: 'chip' },
        ],
        initialValue: 'text',
        category: 'Optional Props',
    },
];

const BarChartPreview: PreviewComponent =({data}) => {
    const { legend, tooltip, size, yRefLabelText, xRefLabelText, xRefLineValue, yRefLineValue, yRefLineStyle, ...rest } = data;
    return (
        <Box sx={{alignItems: 'center', ml: 4, mt: 2}}>
            <BarchartFullConfig
                data={chartData}
                bars={[{ dataKey: "Battery", stroke: "#0088f2" }]}
                xAxisKey="name"
                yAxisUnit="W"
                yRefLabelText={yRefLabelText}
                xRefLabelText={xRefLabelText}
                legend={legend}
                tooltip={tooltip}
                size={size}
                xRefLineValue={xRefLineValue}
                yRefLineValue={yRefLineValue}
                yRefLineStyle={yRefLineStyle}
                {...removeEmptyProps(rest)} 
            />
        </Box>
    );
};

const generateSnippet: CodeSnippetFunction = (data) =>
    `<BarchartFullConfig 
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    ${getPropsToString(getPropsMapping(data, inputConfig), { join: '\n\t' })}
/>`
        .replace(/^\s*$(?:\r\n?|\n)/gm, '')
        .replace(/(?:^|)( {4}|\t)/gm, '    ');

export const BarChartPlaygroundComponent = (): JSX.Element => (
    <Box
        sx={{
            width: '100%',
            height: { xs: 'calc(100vh - 105px)', sm: 'calc(100vh - 113px)' },
        }}
    >
        <Playground inputConfig={inputConfig} codeSnippet={generateSnippet} previewComponent={BarChartPreview} />
    </Box>
);
