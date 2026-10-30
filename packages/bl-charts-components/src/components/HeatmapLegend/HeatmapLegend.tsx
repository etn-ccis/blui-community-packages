import React from 'react';
import { Box, SxProps, Theme } from '@mui/material';
import { ChannelValue } from '@brightlayer-ui/react-components';

export type HeatmapLegendProps = {
    variant: 'row' | 'gradient';
    colors: string[];
    labels?: string[];
    textColor: string;
    className?: string;
    sx?: SxProps<Theme>;
    min?: number;
    max?: number;
    unit?: string;
    unitPrefix?: boolean;
    barWidth?: number;
    labelPosition?: 'before' | 'after';
    showBar?: boolean;
};

export const HeatmapLegend = ({
    variant,
    colors,
    labels = [],
    textColor,
    className,
    sx,
    min = 0,
    max = 0,
    unit = '',
    unitPrefix = false,
    barWidth = 8,
    labelPosition = 'after',
    showBar = true,
}: HeatmapLegendProps): JSX.Element => {
    if (variant === 'row') {
        return (
            <Box
                className={className}
                sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '20px', pb: '8px', ...sx }}
            >
                {[...colors].reverse().map((legendColor, index) => (
                    <Box key={`${legendColor}-${index}`} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Box
                            sx={{
                                width: 24,
                                height: 24,
                                flex: '0 0 24px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: legendColor }} />
                        </Box>
                        <Box
                            component="span"
                            sx={{
                                maxWidth: 160,
                                color: textColor,
                                fontSize: 16,
                                fontWeight: 400,
                                lineHeight: 'normal',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {labels[index] ?? ''}
                        </Box>
                    </Box>
                ))}
            </Box>
        );
    }

    const bar = (
        <Box
            sx={{
                width: barWidth,
                flexShrink: 0,
                height: '100%',
                borderRadius: `${barWidth / 2}px`,
                background: `linear-gradient(to bottom, ${[...colors].reverse().join(', ')})`,
            }}
        />
    );
    const valueLabels = (
        <Box
            sx={{
                display: 'flex',
                width: 59.5,
                minWidth: 0,
                flexGrow: 1,
                flexDirection: 'column',
                justifyContent: 'space-between',
                color: textColor,
                textAlign: labelPosition === 'before' ? 'right' : 'left',
            }}
        >
            {[max, min].map((value, index) => (
                <Box
                    component="span"
                    key={`${index}-${value}`}
                    sx={{
                        display: 'block',
                        width: '100%',
                        minWidth: 0,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        color: textColor,
                        fontSize: 14,
                        lineHeight: 1.5,
                    }}
                >
                    <ChannelValue
                        value={value.toLocaleString('en-US')}
                        units={unit}
                        prefix={unitPrefix}
                        unitSpace="show"
                        fontSize={14}
                        sx={{
                            display: 'inline',
                            '& .BluiChannelValue-text': { display: 'inline' },
                        }}
                    />
                </Box>
            ))}
        </Box>
    );

    return (
        <Box className={className} sx={{ display: 'flex', gap: showBar ? 0.75 : 0, ...sx }}>
            {showBar && labelPosition === 'after' ? bar : null}
            {valueLabels}
            {showBar && labelPosition === 'before' ? bar : null}
        </Box>
    );
};
