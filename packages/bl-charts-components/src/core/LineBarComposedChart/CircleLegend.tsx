import React from 'react';
import { LineBarComposedChartClassKey } from './LineBarComposedChartClasses';
import { Box, Typography } from '@mui/material';
import { LegendPayloadItem } from './types';

type CircleLegendProps = {
    payload: LegendPayloadItem[];
};

export const CircleLegend = ({
    payload,
    generatedClasses,
}: CircleLegendProps & {
    generatedClasses: Record<LineBarComposedChartClassKey, string>;
}): JSX.Element => (
    <Box
        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}
        className={generatedClasses.legend}
    >
        {payload.map((entry) => {
            const { dataKey, color, icon } = entry;
            return (
                <Box
                    key={dataKey}
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '8px',
                    }}
                    className={generatedClasses.legendItem}
                >
                    {icon ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</Box>
                    ) : (
                        <Box
                            sx={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                backgroundColor: color,
                            }}
                        />
                    )}
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }} className={generatedClasses.legendLabel}>
                        {dataKey}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);
