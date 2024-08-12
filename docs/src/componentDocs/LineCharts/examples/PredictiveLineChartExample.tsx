import React from 'react';
import { ExampleShowcase } from '../../../shared';
import LineWithPrediction from '../../LineCharts/chartCode/PredictiveLineChart';
import { data } from '../../data/getDayChartData';


export const PredictiveLineChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <LineWithPrediction
            data={data.fields} 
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
            yAxisKey='y'
            xAxisKey='x'
            dots={false}
            tooltip={true}
        />
   </ExampleShowcase>
);