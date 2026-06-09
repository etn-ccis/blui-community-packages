import React, { useMemo } from 'react';
import { Cell, PieChart, Pie, ResponsiveContainer } from 'recharts';
import { Box, Typography } from '@mui/material';
import { ListItemTag } from '@brightlayer-ui/react-components';

export interface GaugeProps {
    /** The current value to display on the gauge */
    value: number;
    /** The minimum value of the gauge (default: 0) */
    min?: number;
    /** The maximum value of the gauge (default: 100) */
    max?: number;
    /** The unit to display after the value (e.g., '%', 'kW') */
    unit?: string;
    /** Width of the gauge chart in pixels */
    width?: number;
    /** Height of the gauge chart in pixels */
    height?: number;
    /** The color of the gauge fill */
    color?: string;
    /** The color of the gauge background track */
    trackColor?: string;
    /** Whether to show the value text in the center */
    showValue?: boolean;
    /** Font size for the value */
    valueFontSize?: string;
    /** Font size for the unit */
    unitFontSize?: string;
    /** Thickness of the gauge arc in pixels (default: 18) */
    arcThickness?: number;
    /** Start angle of the arc in degrees (default: 180) */
    startAngle?: number;
    /** End angle of the arc in degrees (default: 0) */
    endAngle?: number;
    /** Vertical position of the arc center as percentage (default: '100%' for semicircle, use '50%' for full circle) */
    centerY?: string;
    /** Horizontal position of the arc center as percentage (default: '50%') */
    centerX?: string;
    /** Label text to display above the value */
    label?: string;
    /** Background color of the label tag */
    labelBackgroundColor?: string;
    /** Font color of the label tag */
    labelFontColor?: string;
    /** Enable threshold-based coloring (green >80%, yellow 55-80%, red <55%) */
    isThreshold?: boolean;
    /** Color for values above 80% threshold (default: '#2CA618') */
    thresholdGreenColor?: string;
    /** Color for values between 55-80% threshold (default: '#F0AA1F') */
    thresholdYellowColor?: string;
    /** Color for values below 55% threshold (default: '#CA3C3D') */
    thresholdRedColor?: string;
}

const Gauge: React.FC<GaugeProps> = ({
    value,
    min = 0,
    max = 100,
    unit = '',
    width = 322,
    height = 177,
    color = '#005EB8',
    trackColor = '#E0E0E0',
    showValue = true,
    valueFontSize = '34px',
    unitFontSize = '20px',
    arcThickness = 18,
    startAngle = 180,
    endAngle = 0,
    centerY = '100%',
    centerX = '50%',
    label,
    labelBackgroundColor,
    labelFontColor,
    isThreshold = false,
    thresholdGreenColor = '#2CA618',
    thresholdYellowColor = '#F0AA1F',
    thresholdRedColor = '#CA3C3D',
}) => {
    // Normalize value between min and max
    const normalizedValue = Math.min(Math.max(value, min), max);
    const percentage = ((normalizedValue - min) / (max - min)) * 100;

    // Calculate arc span to determine text positioning
    const arcSpan = Math.abs(startAngle - endAngle);
    const isLargerThanSemiCircle = arcSpan > 180;

    // Determine arc color based on threshold mode
    const getThresholdColor = (): string => {
        if (percentage > 80) return thresholdGreenColor;
        if (percentage >= 55) return thresholdYellowColor;
        return thresholdRedColor;
    };
    const arcColor = isThreshold ? getThresholdColor() : color;

    // Data for the filled arc and remaining track
    const data = useMemo(
        () => [
            { name: 'filled', value: percentage, color: arcColor },
            { name: 'track', value: 100 - percentage, color: trackColor },
        ],
        [percentage, arcColor, trackColor]
    );

    return (
        <Box
            sx={{
                position: 'relative',
                width,
                height,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}
        >
            <ResponsiveContainer width={240} height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx={centerX}
                        cy={centerY}
                        startAngle={startAngle}
                        endAngle={endAngle}
                        innerRadius={120 - arcThickness}
                        outerRadius={120}
                        dataKey="value"
                        stroke="none"
                        paddingAngle={0}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            {showValue && (
                <Box
                    sx={{
                        position: 'absolute',
                        ...(isLargerThanSemiCircle
                            ? {
                                  top: '50%',
                                  left: '50%',
                                  transform: 'translate(-50%, -50%)',
                              }
                            : {
                                  bottom: '0px',
                                  left: '50%',
                                  transform: 'translateX(-50%)',
                              }),
                        textAlign: 'center',
                    }}
                >
                    {label && (
                        <ListItemTag
                            label={label}
                            {...(labelBackgroundColor && { backgroundColor: labelBackgroundColor })}
                            {...(labelFontColor && { fontColor: labelFontColor })}
                            sx={{ mb: 1 }}
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            {...({} as any)}
                        />
                    )}
                    <Typography
                        sx={{
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 600,
                            fontSize: valueFontSize,
                            lineHeight: '40px',
                            color: '#353C44',
                        }}
                    >
                        {normalizedValue.toLocaleString()}
                    </Typography>
                    {unit && (
                        <Typography
                            sx={{
                                fontFamily: 'Open Sans, sans-serif',
                                fontWeight: 300,
                                fontSize: unitFontSize,
                                color: '#353C44',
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

export default Gauge;
