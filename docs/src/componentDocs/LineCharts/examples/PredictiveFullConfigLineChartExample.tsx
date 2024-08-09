import React from 'react';
import { ExampleShowcase } from '../../../shared';
import LineWithFullConfigPredictive from '../../LineCharts/chartCode/LineWithFullConfigPredictive';
import { data } from '../../data/getDayChartData';


export const PredictiveFullConfigLineChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <LineWithFullConfigPredictive 
            data={data.fields} 
            lines={[{ 
                dataKey: 'Battery',
                dataKey1: 'measured',
                dataKey2: 'forecast',
                dataLabel1: 'BatteryMeasured',
                dataLabel2: 'BatteryPredicted',
                stroke: '#f47721'},
            {
                dataKey: 'EDF',
                dataKey1: 'measured',
                dataKey2: 'forecast',
                dataLabel1: 'EDFMeasured',
                dataLabel2: 'EDFPredicted',
                stroke: '#39b620'
            }]} 
            tooltip={true} 
            size='medium' 
            xAxisKey='x'
            yAxisKey='y'
            yAxisUnit='W'
            xRefLabelText='XrefLine'
            xRefLineValue={1641061810}
            dataKey1='measured'
            dataKey2='forecast'
            dots={false}
        />
   </ExampleShowcase>
);