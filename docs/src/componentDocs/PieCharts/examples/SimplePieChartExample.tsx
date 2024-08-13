import React from 'react';
import { ExampleShowcase } from '../../../shared';
import Piechart from '../../PieCharts/chartCode/Piechart';
import { data } from '../../data/PieChartData';


export const SimplePieChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <Piechart data={data} size='medium' donut={false}/>
   </ExampleShowcase>
);