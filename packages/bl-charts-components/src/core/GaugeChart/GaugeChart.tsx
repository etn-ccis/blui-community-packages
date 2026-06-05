import React from 'react';
import { Box, Typography } from '@mui/material';
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts';
import { GaugeChartProps, GaugeThreshold } from './types';
import { dataVisLightPalette } from '../../tokens/colors';

const getColorForValue = (value: number, thresholds?: GaugeThreshold[], defaultColor?: string): string => {
    if (!thresholds || thresholds.length === 0) {
        return defaultColor || dataVisLightPalette.primaryBlue;
    }
    for (const threshold of thresholds) {
        if (value >= threshold.from && value <= threshold.to) {
            return threshold.color;
        }
    }
    return defaultColor || dataVisLightPalette.primaryBlue;
};

const getSizeConfig = (
    size: 'small' | 'medium' | 'large'
): { width: number; height: number; innerRadius: string; outerRadius: string; fontSize: string; labelSize: string } => {
    switch (size) {
        case 'small':
            return {
                width: 200,
                height: 157,
                innerRadius: '70%',
                outerRadius: '100%',
                fontSize: '24px',
                labelSize: '12px',
            };
        case 'medium':
            return {
                width: 250,
                height: 196,
                innerRadius: '70%',
                outerRadius: '100%',
                fontSize: '34px',
                labelSize: '14px',
            };
        case 'large':
        default:
            return {
                width: 300,
                height: 236,
                innerRadius: '70%',
                outerRadius: '100%',
                fontSize: '34px',
                labelSize: '16px',
            };
    }
};

export const GaugeChart: React.FC<GaugeChartProps> = (props) => {
    const {
        value,
        min = 0,
        max = 100,
        unit = '',
        size = 'medium',
        color,
        trackColor = '#e0e0e0',
        showValue = true,
        startAngle = 180,
        endAngle = 0,
        thresholds,
    } = props;

    const sizeConfig = getSizeConfig(size);
    const normalizedValue = Math.min(Math.max(value, min), max);
    const fillColor = getColorForValue(normalizedValue, thresholds, color);

    const data = [
        {
            name: 'value',
            value: normalizedValue,
            fill: fillColor,
        },
    ];

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                fontFamily: 'Open Sans',
                position: 'relative',
                width: sizeConfig.width,
                height: sizeConfig.height,
            }}
        >
            <ResponsiveContainer width={400} height={457}>
                <RadialBarChart
                    cx="50%"
                    cy="100%"
                    innerRadius={sizeConfig.innerRadius}
                    outerRadius={sizeConfig.outerRadius}
                    startAngle={startAngle}
                    endAngle={endAngle}
                    data={data}
                    barSize={10}
                >
                    <PolarAngleAxis type="number" domain={[min, max]} angleAxisId={0} tick={false} />
                    <RadialBar background={{ fill: trackColor }} dataKey="value" cornerRadius={0} angleAxisId={0} />
                </RadialBarChart>

            </ResponsiveContainer>
            {showValue && (
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: '-35%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        textAlign: 'center',
                    }}
                >
                    {normalizedValue && (
                        <Typography
                            sx={{
                                fontFamily: 'Open Sans',
                                fontWeight: 600,
                                fontSize: '34px',
                                lineHeight: '40px',
                                letterSpacing: '0px',
                                textAlign: 'center',
                                color: '#424e54',
                            }}
                        >
                            {normalizedValue}
                        </Typography>
                    )}
                    {unit && (
                        <Typography
                            sx={{
                                fontSize: sizeConfig.labelSize,
                                fontWeight: 400,
                                color: '#6b7980',
                            }}
                        >
                            {unit}
                        </Typography>
                    )}
                </Box>
            )}
        </Box>
    );
};
