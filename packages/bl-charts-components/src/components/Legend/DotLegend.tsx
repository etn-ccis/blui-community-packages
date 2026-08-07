import React from 'react';
import { Box, Typography } from '@mui/material';
import { LineChartClassKey } from '../../core';

type DotLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
    hoveredDataKey: string | null;
    disable: string[];
    setHoveredDataKey: React.Dispatch<React.SetStateAction<string | null>>;
    generatedClasses: Record<LineChartClassKey, string>;
};

export const DotLegend: React.FC<DotLegendProps> = ({
    payload,
    hoveredDataKey,
    disable,
    setHoveredDataKey,
    generatedClasses,
}) => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry) => {
            const { dataKey, color, value } = entry;
            const isDimmed = disable.includes(dataKey) || (hoveredDataKey !== null && hoveredDataKey !== dataKey);
            return (
                <Box
                    key={dataKey}
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '8px',
                        opacity: isDimmed ? 0.5 : 1,
                        cursor: 'pointer',
                    }}
                    onMouseEnter={() => {
                        setHoveredDataKey(dataKey);
                    }}
                    onMouseLeave={() => {
                        setHoveredDataKey(null);
                    }}
                    className={generatedClasses.legendItem}
                >
                    <Box
                        sx={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            backgroundColor: color,
                        }}
                    />
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }} className={generatedClasses.legendLabel}>
                        {value}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);
