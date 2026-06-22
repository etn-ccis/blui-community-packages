import React, { useState } from 'react';
import { LineBarChart } from '@blui-community/bl-charts-components';
import { Box, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Switch } from '@mui/material';

const sampleData = [
    { name: 'Mon', bars: 4000, lines: 2400 },
    { name: 'Tue', bars: 3000, lines: 1398 },
    { name: 'Wed', bars: 2000, lines: 9800 },
    { name: 'Thu', bars: 2780, lines: 3908 },
    { name: 'Fri', bars: 1890, lines: 4800 },
    { name: 'Sat', bars: 2390, lines: 3800 },
    { name: 'Sun', bars: 2490, lines: 4300 },
];

export const LineBarChartPlaygroundComponent = (): JSX.Element => {
    const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');
    const [legendType, setLegendType] = useState<'circle' | 'checkbox'>('circle');
    const [showLegend, setShowLegend] = useState(true);
    const [showTooltip, setShowTooltip] = useState(true);
    const [orientation, setOrientation] = useState<'vertical' | 'horizontal'>('vertical');

    return (
        <Box sx={{ padding: '24px', display: 'flex', gap: '32px' }}>
            <Box sx={{ flex: 1 }}>
                <LineBarChart
                    bars={[
                        { dataKey: 'bars', fill: '#2196F3' },
                    ]}
                    lines={[
                        { dataKey: 'lines', stroke: '#FF9800' },
                    ]}
                    xAxisKey="name"
                    data={sampleData}
                    yAxisUnit="units"
                    size={size}
                    legend={showLegend}
                    legendType={legendType}
                    tooltip={showTooltip}
                    orientation={orientation}
                />
            </Box>

            <Box sx={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <FormControl fullWidth>
                    <FormLabel>Size</FormLabel>
                    <RadioGroup
                        value={size}
                        onChange={(e) => setSize(e.target.value as 'small' | 'medium' | 'large')}
                    >
                        <FormControlLabel value="small" control={<Radio />} label="Small" />
                        <FormControlLabel value="medium" control={<Radio />} label="Medium" />
                        <FormControlLabel value="large" control={<Radio />} label="Large" />
                    </RadioGroup>
                </FormControl>

                <FormControl fullWidth>
                    <FormLabel>Orientation</FormLabel>
                    <RadioGroup
                        value={orientation}
                        onChange={(e) => setOrientation(e.target.value as 'vertical' | 'horizontal')}
                    >
                        <FormControlLabel value="vertical" control={<Radio />} label="Vertical" />
                        <FormControlLabel value="horizontal" control={<Radio />} label="Horizontal" />
                    </RadioGroup>
                </FormControl>

                <FormControl fullWidth>
                    <FormLabel>Legend Type</FormLabel>
                    <RadioGroup
                        value={legendType}
                        onChange={(e) => setLegendType(e.target.value as 'circle' | 'checkbox')}
                    >
                        <FormControlLabel value="circle" control={<Radio />} label="Circle" />
                        <FormControlLabel value="checkbox" control={<Radio />} label="Checkbox" />
                    </RadioGroup>
                </FormControl>

                <FormControlLabel
                    control={<Switch checked={showLegend} onChange={(e) => setShowLegend(e.target.checked)} />}
                    label="Show Legend"
                />

                <FormControlLabel
                    control={<Switch checked={showTooltip} onChange={(e) => setShowTooltip(e.target.checked)} />}
                    label="Show Tooltip"
                />
            </Box>
        </Box>
    );
};
