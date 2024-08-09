import React from 'react';
import { ExampleShowcase } from '../../../shared';
import BarchartRefLine from '../chartCode/BarchartRefLine';
import { data } from '../../data/data';


export const RefLineBarChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <BarchartRefLine
            data={data}
            bars={[{ dataKey: 'Battery', stroke: '#0088f2' }]} 
            xAxisKey='name' 
            yAxisUnit='W' 
            yRefLabelText='YrefLine'
            xRefLabelText='XrefLine'
            xRefLineValue='Fri'
            yRefLineValue='500'
        />
   </ExampleShowcase>
);