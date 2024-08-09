import React from 'react';
import { ExampleShowcase } from '../../../shared';
import BarChartCustomLegend from '../../BarCharts/chartCode/BarChartCustomLegend';
import { data } from '../../data/data';


export const InteractiveBarChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <BarChartCustomLegend
            data={data} 
            bars={[{ dataKey: 'Battery', stroke: '#0088f2', stackId: 'a' }, { dataKey: 'EV Charger', stroke: '#f0cb2f', stackId: 'b' }]} 
            size='medium' 
            xAxisKey='name' 
            yAxisUnit='W' 
        />
   </ExampleShowcase>
);