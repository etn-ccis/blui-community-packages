import React, { useState } from 'react';
import { ExampleShowcase } from '../../../shared';
// import DataManipulation from '../../DataGranularity/chartCode/DataManipulation';
// import { data } from '../../data/generatedData'
import TimeSelector from '../../DataGranularity/chartCode/TimeSelector';

export const DynamicDataSelectorExample = (): JSX.Element => (
    
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <TimeSelector graphWidth={900} />
       {/* <DataManipulation data={data} tooltip={true} legend={true} lines={[{ dataKey: 'avg', stroke: '#0088f2'}]} xAxisKey='timestamp' graphWidth='900' graphHeight='500' label='Dynamic Data Selector Line Chart'/> */}
   </ExampleShowcase>
);