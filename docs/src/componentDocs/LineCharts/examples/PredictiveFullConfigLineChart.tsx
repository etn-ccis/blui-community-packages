import React from 'react';
import Box from '@mui/material/Box';
import { CodeBlock, CodeBlockActionButtonRow } from '../../../shared';
import { PredictiveFullConfigLineChartExample} from './PredictiveFullConfigLineChartExample';

const codeSnippet =
`<LineWithFullConfigPrediction 
    data={dataPredictive.fields} 
    lines={[
        { 
            dataKey: 'Battery',
            dataKey1: 'measured',
            dataKey2: 'forecast',
            dataLabel1: 'BatteryMeasured',
            dataLabel2: 'BatteryPredicted',
            stroke: '#f47721'
        },
        {
            dataKey: 'EDF',
            dataKey1: 'measured',
            dataKey2: 'forecast',
            dataLabel1: 'EDFMeasured',
            dataLabel2: 'EDFPredicted',
            stroke: '#39b620'
        }
    ]}
    dataKey1='measured'
    dataKey2='forecast'
    tooltip={true} 
    size='medium' 
    xAxisKey='x'
    yAxisKey='y'
    yAxisUnit='W'
    xRefLabelText='XrefLine'
    xRefLineValue={1641061810}
    dots={false}
/>`;

export const PredictiveFullConfigLineChart = (): JSX.Element => (
    <Box>
        <PredictiveFullConfigLineChartExample />
        <Box sx={{ pb: 2}}>
            In addition to the fully configured original line chart, we've developed a variant that integrates the predictive line chart.
        </Box>
        <CodeBlock code={codeSnippet} language="jsx" />
        <CodeBlockActionButtonRow
            copyText={codeSnippet}
            url="componentDocs/LineCharts/chartCode/LineWithFullConfigPrediction.jsx"
        />
    </Box>
);
