import React, { useRef } from 'react';
import { DataManipulationProps, TooltipDataGranularityProps } from './types';
import { LineChart, LineChartProps } from '../LineChart';
import Box from '@mui/material/Box';

export const DataManipulation: React.FC<LineChartProps> = (props) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const {
        lines,
        data,
        type,
        ...otherProps
    } = props;

    return (
        <Box ref={wrapperRef} sx={{ fontFamily: 'Open Sans', fontStyle: 'normal', fontWeight: 400 }}>
            <LineChart type='dynamic' lines={lines} data={data} {...otherProps} />
        </Box>
    );
};
