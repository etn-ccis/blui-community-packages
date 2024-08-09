import React from 'react';
import { ExampleShowcase } from '../../../shared';
// import Barcharts from '../../BarCharts/chartCode/Barcharts';
import { data } from '../../data/data';


export const DataChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       {/* <Barcharts data={data} bars={[{ dataKey: 'Battery', stroke: '#0088f2' }]} size='medium' xAxisKey='name' yAxisUnit='W' /> */}
   </ExampleShowcase>
);