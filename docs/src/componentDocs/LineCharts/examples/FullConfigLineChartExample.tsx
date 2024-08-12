import React from 'react';
import { ExampleShowcase } from '../../../shared';
import LineWithFullConfig from '../../LineCharts/chartCode/LineWithFullConfig';
import { data } from '../../data/data';


export const FullConfigLineChartExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
      <LineWithFullConfig 
         data={data}
         xAxisKey='name'
         yAxisUnit='W'
         lines={[
            { dataKey: 'Battery', stroke: '#0088f2' }, 
            { dataKey: 'EV Charger', stroke: '#f0cb2f' }, 
            { dataKey: 'Battery1', stroke: '#f47721' }
         ]}
         xRefLineValue='Fri'
         yRefLineValue={5000}
         yRefLabelText='YrefLine'
         xRefLabelText='XrefLine'
         underlays='horizontal'
         size='medium'      
      />
      </ExampleShowcase>
);