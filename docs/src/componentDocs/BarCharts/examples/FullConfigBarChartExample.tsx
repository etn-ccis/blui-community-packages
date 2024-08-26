import React from 'react';
import { ExampleShowcase } from '../../../shared';
// import BarchartFullConfig from '../../BarCharts/chartCode/BarchartFullConfig';
import { BarchartFullConfig } from '@blui-community/bl-charts-components';
import { data } from '../../data/data';


export const FullConfigBarChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <BarchartFullConfig
            data={data}
            bars={[{ dataKey: 'Battery', stroke: '#0088f2', stackId: 'a' }, { dataKey: 'EV Charger', stroke: '#f0cb2f', stackId: 'b' }]} 
            xAxisKey='name' 
            yAxisUnit='W' 
            yRefLabelText='YrefLine'
            xRefLabelText='XrefLine'
            xRefLineValue='Fri'
            yRefLineValue='500'
            size='medium'
            legend={true}
            tooltip={true}
        />
   </ExampleShowcase>
);