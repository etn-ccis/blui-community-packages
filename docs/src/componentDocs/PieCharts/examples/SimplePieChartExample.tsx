import React from 'react';
import { ExampleShowcase } from '../../../shared';
import PieChartSimple from '../../PieCharts/chartCode/PieChartSimple';
import { data } from '../../data/PieChartData';


export const SimplePieChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <PieChartSimple data={data} size='medium' />
   </ExampleShowcase>
);