import React from 'react';
import { ExampleShowcase } from '../../../shared';
// import Piechart from '../../PieCharts/chartCode/Piechart';
import { PiechartFullConfig } from '@blui-community/bl-charts-components';
import { data } from '../../data/PieChartData';


export const SimplePieChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <PiechartFullConfig data={data} size='medium' donut={false}/>
   </ExampleShowcase>
);