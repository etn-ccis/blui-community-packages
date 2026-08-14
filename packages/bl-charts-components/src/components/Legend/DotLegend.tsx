import React from 'react';
import { Box, Typography } from '@mui/material';
import { LineChartClassKey } from '../../core';
import { chartMotion } from '../../tokens';

type DotLegendProps = {
    payload: Array<{ dataKey: string; color: string; value: string }>;
    hoveredDataKey: string | null;
    disable: string[];
    setHoveredDataKey: React.Dispatch<React.SetStateAction<string | null>>;
    generatedClasses: Record<LineChartClassKey, string>;
    onLegendHover?: (dataKey: string) => void;
    onLegendLeave?: () => void;
};

export const DotLegend: React.FC<DotLegendProps> = ({
    payload,
    hoveredDataKey,
    disable,
    setHoveredDataKey,
    generatedClasses,
    onLegendHover,
    onLegendLeave,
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
                        cursor: onLegendHover ? 'pointer' : undefined,
                        opacity: isDimmed ? chartMotion.hover.legend.unselectedOpacity : 1,
                    }}
                    onMouseEnter={() => {
                        setHoveredDataKey(dataKey);
                        onLegendHover?.(dataKey);
                    }}
                    onMouseLeave={() => {
                        setHoveredDataKey(null);
                        onLegendLeave?.();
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
