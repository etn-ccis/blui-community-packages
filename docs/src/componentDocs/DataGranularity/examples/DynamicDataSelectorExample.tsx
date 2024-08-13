import React, { useState } from 'react';
import { ExampleShowcase } from '../../../shared';
import TimeSelector from '../../DataGranularity/chartCode/TimeSelector';
import DataManipulation from '../../DataGranularity/chartCode/DataManipulation';
import { data } from '../../data/generatedData';

export const DynamicDataSelectorExample = (): JSX.Element => (
    
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
        {/* <TimeSelector graphWidth={900} /> */}
        <DataManipulation 
            data={data}
            lines={[{ dataKey: 'avg',  stroke: '#0088f2' }]}
            xAxisKey='timestamp'
            graphWidth={900}
            graphHeight={500}
            dots={false}
        />
   </ExampleShowcase>
);