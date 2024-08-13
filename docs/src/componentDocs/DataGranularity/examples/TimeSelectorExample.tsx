import React, { useState } from 'react';
import { ExampleShowcase } from '../../../shared';
import TimeSelector from '../../DataGranularity/chartCode/TimeSelector';

// const [searchCurrent, setSearchCurrent] = useState(true);
// const [granularity, setGranularity] = useState('week');

export const TimeSelectorExample = (): JSX.Element => (
   <ExampleShowcase sx={{ justifyContent: 'center' }}>
       <TimeSelector graphWidth={900} />
   </ExampleShowcase>
);