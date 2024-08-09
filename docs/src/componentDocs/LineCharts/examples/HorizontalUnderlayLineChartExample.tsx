import React from 'react';
import { ExampleShowcase } from '../../../shared';
import LineWithUnderlay from '../../LineCharts/chartCode/LineWithHorizontalUnderlay';
import { data } from '../../data/data';


export const HorizontalUnderlayLineChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <LineWithUnderlay data={data} lines={[{ dataKey: 'Battery', stroke: '#0088f2' }, { dataKey: 'EV Charger', stroke: '#f0cb2f' }, { dataKey: 'Battery1', stroke: '#f47721' }]} thresholdOne={7000} thresholdTwo={8500} size='medium' xAxisKey='name' yAxisUnit='W' />
   </ExampleShowcase>
);