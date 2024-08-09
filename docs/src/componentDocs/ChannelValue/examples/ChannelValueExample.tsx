import React from 'react';
import { ExampleShowcase } from '../../../shared';
import { ChannelValue } from '@brightlayer-ui/react-components';
import Barchart from '../../BarCharts/chartCode/Barchart';
import { data } from '../../data/data';


export const ChannelValueExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <Barchart data={data} bars={[{ dataKey: 'Battery', stroke: '#0088f2' }]} size='medium' xAxisKey='name' yAxisUnit='W' />
   </ExampleShowcase>
);
