import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { PredictiveLineChartExample } from './PredictiveLineChartExample';

const codeSnippet =
`<LineWithPrediction
    data={dataPredictive.fields} 
    lines={[
        { 
            dataKey: 'Battery',
            dataKey1: 'measured',
            dataKey2: 'forecast',
            dataLabel1: 'BatteryMeasured',
            dataLabel2: 'BatteryPredicted',
            stroke: '#0088f2'
        },
        {
            dataKey: 'EDF',
            dataKey1: 'measured',
            dataKey2: 'forecast',
            dataLabel1: 'EDFMeasured',
            dataLabel2: 'EDFPredicted',
            stroke: '#f0cb2f'
        }
    ]}
    xAxisKey='x'
    yAxisKey='y'
    dots={false}
    tooltip={true}
/>`;

export const PredictiveLineChart = (): JSX.Element => (
    <Box>
        <PredictiveLineChartExample />
        <Box sx={{ pb: 2}}>
            For the Predictive Line Chart, it's important to highlight that we're now using the <b>dataPredictive</b> object defined above, with a specific focus on <b>dataPredictive.fields</b>. In addition to the data object, we have made several adjustments to the <b>lines</b> prop to align with our dataset, as well as modifications to other properties like keys.
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/LineCharts/chartCode/PredictiveLineChart.jsx"
        />
    </Box>
);
