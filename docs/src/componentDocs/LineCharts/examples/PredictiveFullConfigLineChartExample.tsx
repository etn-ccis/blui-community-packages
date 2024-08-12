import React from 'react';
import { ExampleShowcase } from '../../../shared';
import LineWithFullConfigPrediction from '../../LineCharts/chartCode/LineWithFullConfigPrediction';
import { data } from '../../data/getDayChartData';


export const PredictiveFullConfigLineChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <LineWithFullConfigPrediction 
            data={data.fields} 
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
            underlays='none'
        />
   </ExampleShowcase>
);