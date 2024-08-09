import React from 'react';
import { ExampleShowcase } from '../../../shared';
import Barchart from '../chartCode/Barchart';
import { data } from '../../data/data';


export const NegativeStackedBarChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <Barchart
            data={data} 
            bars={[{ dataKey: 'Battery', stroke: '#0088f2', stackId: 'a' }, { dataKey: 'EV Charger1', stroke: '#f0cb2f', stackId: 'a' }]} 
            size='medium' 
            xAxisKey='name' 
            yAxisUnit='W' 
            negative={false}
        />
   </ExampleShowcase>
);