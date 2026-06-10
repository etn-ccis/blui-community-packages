import React, { useMemo } from 'react';
import { Cell, PieChart, Pie, ResponsiveContainer } from 'recharts';
import { Box, Tooltip, Typography } from '@mui/material';
import { ListItemTag } from '@brightlayer-ui/react-components';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import * as Colors from '@brightlayer-ui/colors';
import { dataVisLightPalette } from '../../tokens/colors';

export interface GaugeProps {
export type GaugeProps = {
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
    /** Tooltip content shown when hovering the info icon */
    tooltipText?: React.ReactNode;
    /** Enable threshold-based coloring (green >80%, yellow 61-80%, red <=60%) */
    isThreshold?: boolean;
    /** Show threshold value labels outside the arc (default: true when isThreshold is enabled) */
    showThresholdLabels?: boolean;
    /** Color for values above 80% threshold (default: Colors.green[700]) */
    thresholdGreenColor?: string;
    /** Color for values between 61-80% threshold (default: Colors.yellow[500] '#F0CB2F') */
    thresholdYellowColor?: string;
    /** Color for values at or below 60% threshold (default: Colors.red[500]) */
    thresholdRedColor?: string;
};

const Gauge: React.FC<GaugeProps> = ({
    value,
    min = 0,
    max = 100,
    unit = '',
    width = 322,
    height = 177,
    color = dataVisLightPalette.primaryBlue,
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
    tooltipText,
    isThreshold = false,
    showThresholdLabels,
    thresholdGreenColor = Colors.green[500],
    thresholdYellowColor = Colors.yellow[500],
    thresholdRedColor = Colors.red[500],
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
        if (percentage > 60) return thresholdYellowColor;
        return thresholdRedColor;
    };
    
    const arcColor = isThreshold ? getThresholdColor() : color;

    // Determine default label for threshold mode
    const getThresholdLabel = (): string => {
        if (percentage > 80) return 'HEALTHY';
        if (percentage > 60) return 'MEDIUM RISK';
        return 'HIGH RISK';
    };
    const getThresholdLabelBgColor = (): string => {
        if (percentage > 80) return `${thresholdGreenColor}1A`; // 10% opacity green
        if (percentage > 60) return thresholdYellowColor;
        return thresholdRedColor;
    };
    const getThresholdLabelFontColor = (): string | undefined => {
        if (percentage > 80) return thresholdGreenColor; // Green text on light green background
        return undefined; // Default white text on solid backgrounds
    };
    const displayLabel = label ?? (isThreshold ? getThresholdLabel() : undefined);
    const displayLabelBgColor = labelBackgroundColor ?? (isThreshold ? getThresholdLabelBgColor() : undefined);
    const displayLabelFontColor = labelFontColor ?? (isThreshold ? getThresholdLabelFontColor() : undefined);
    const displayTooltipText =
        tooltipText ??
        (isThreshold ? (
            <>
                {'High Risk: 0-60'}
                <br />
                {'Medium Risk: 61-80'}
                <br />
                {'Healthy: 81-100'}
            </>
        ) : undefined);

    // Helper function to convert hex color to rgba with opacity
    const hexToRgba = (hex: string, alpha: number): string => {
        const sanitizedHex = hex.replace('#', '');
        const r = parseInt(sanitizedHex.substring(0, 2), 16);
        const g = parseInt(sanitizedHex.substring(2, 4), 16);
        const b = parseInt(sanitizedHex.substring(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    // Data for the filled arc and remaining track
    const data = useMemo(() => {
        if (isThreshold) {
            // Create segments with gaps at threshold points (60% and 80%)
            // Gaps are always visible regardless of current value
            const gapSize = 0.5; // 0.5% gap
            const segments = [];
            
            // Segment 1: 0-60% (HIGH RISK zone)
            const zone1Size = 60 - gapSize;
            if (percentage <= zone1Size) {
                segments.push({ name: 'filled-1', value: percentage, color: arcColor });
                segments.push({ name: 'track-1', value: zone1Size - percentage, color: hexToRgba(thresholdRedColor, 0.15) });
            } else {
                segments.push({ name: 'filled-1', value: zone1Size, color: arcColor });
            }
            segments.push({ name: 'gap1', value: gapSize, color: 'white' });
            
            // Segment 2: 61-80% (MEDIUM RISK zone)
            const zone2Size = 20 - gapSize;
            if (percentage > 60 && percentage <= 80 - gapSize) {
                segments.push({ name: 'filled-2', value: percentage - 60, color: arcColor });
                segments.push({ name: 'track-2', value: 80 - gapSize - percentage, color: hexToRgba(thresholdYellowColor, 0.15) });
            } else if (percentage > 80 - gapSize) {
                segments.push({ name: 'filled-2', value: zone2Size, color: arcColor });
            } else {
                segments.push({ name: 'track-2', value: zone2Size, color: hexToRgba(thresholdYellowColor, 0.15) });
            }
            segments.push({ name: 'gap2', value: gapSize, color: 'white' });
            
            // Segment 3: 81-100% (HEALTHY zone)
            const zone3Size = 20;
            if (percentage > 80) {
                segments.push({ name: 'filled-3', value: percentage - 80, color: arcColor });
                segments.push({ name: 'track-3', value: 100 - percentage, color: hexToRgba(thresholdGreenColor, 0.15) });
            } else {
                segments.push({ name: 'track-3', value: zone3Size, color: hexToRgba(thresholdGreenColor, 0.15) });
            }
            
            return segments;
        }
        
        // Non-threshold mode: simple filled/track
        return [
            { name: 'filled', value: percentage, color: arcColor },
            { name: 'track', value: 100 - percentage, color: trackColor },
        ];
    }, [percentage, arcColor, isThreshold, thresholdGreenColor, thresholdRedColor, thresholdYellowColor, trackColor]);

    // Calculate threshold label positions
    const shouldShowThresholdLabels = showThresholdLabels ?? isThreshold;
    const containerWidth = 240;
    const getThresholdLabelPosition = (thresholdPercent: number): { x: number; y: number } => {
        const totalAngle = startAngle - endAngle;
        const angle = startAngle - (totalAngle * thresholdPercent) / 100;
        const angleRad = (angle * Math.PI) / 180;
        const radius = 130; // 10px outside the outer radius (120)
        
        // Parse centerX and centerY percentages to get actual pixel positions
        const cxPercent = parseFloat(centerX) / 100;
        const cyPercent = parseFloat(centerY) / 100;
        const cx = containerWidth * cxPercent;
        const cy = height * cyPercent;
        
        return {
            x: cx + radius * Math.cos(angleRad),
            y: cy - radius * Math.sin(angleRad),
        };
    };
    const threshold0Position = getThresholdLabelPosition(0);
    const threshold60Position = getThresholdLabelPosition(60);
    const threshold80Position = getThresholdLabelPosition(80);
    const threshold100Position = getThresholdLabelPosition(100);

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
            {shouldShowThresholdLabels && (
                <>
                    <Typography
                        sx={{
                            position: 'absolute',
                            left: `calc(50% - 120px + ${threshold0Position.x}px)`,
                            top: `${threshold0Position.y}px`,
                            transform: 'translate(-50%, -50%)',
                            fontSize: '12px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: '#6B7280',
                        }}
                    >
                        0
                    </Typography>
                    <Typography
                        sx={{
                            position: 'absolute',
                            left: `calc(50% - 120px + ${threshold60Position.x}px)`,
                            top: `${threshold60Position.y}px`,
                            transform: 'translate(-50%, -50%)',
                            fontSize: '12px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: '#6B7280',
                        }}
                    >
                        60
                    </Typography>
                    <Typography
                        sx={{
                            position: 'absolute',
                            left: `calc(50% - 120px + ${threshold80Position.x}px)`,
                            top: `${threshold80Position.y}px`,
                            transform: 'translate(-50%, -50%)',
                            fontSize: '12px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: '#6B7280',
                        }}
                    >
                        80
                    </Typography>
                    <Typography
                        sx={{
                            position: 'absolute',
                            left: `calc(50% - 120px + ${threshold100Position.x}px)`,
                            top: `${threshold100Position.y}px`,
                            transform: 'translate(-50%, -50%)',
                            fontSize: '12px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: '#6B7280',
                        }}
                    >
                        100
                    </Typography>
                </>
            )}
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
                    {displayLabel && (
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 0.5,
                                mb: -0.5,
                            }}
                        >
                            <ListItemTag
                                label={displayLabel}
                                {...(displayLabelBgColor && { backgroundColor: displayLabelBgColor })}
                                {...(displayLabelFontColor && { fontColor: displayLabelFontColor })}
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                {...({} as any)}
                            />
                            {displayTooltipText ? (
                                <Tooltip
                                    title={displayTooltipText}
                                    arrow
                                    slotProps={{
                                        tooltip: {
                                            sx: {
                                                bgcolor: Colors.white[50],
                                                color: '#353C44',
                                                border: '1px solid rgba(77, 92, 106, 0.12)',
                                                boxShadow:
                                                    '0px 0px 1px rgba(0, 0, 0, 0.12), 0px 8px 8px rgba(0, 0, 0, 0.12), 0px 10px 16px rgba(0, 0, 0, 0.12)',
                                                fontFamily: 'Open Sans, sans-serif',
                                                fontSize: '16px',
                                                fontWeight: 400,
                                                lineHeight: '24px',
                                                p: '12px',
                                            },
                                        },
                                        arrow: {
                                            sx: {
                                                color: Colors.white[50],
                                                '&:before': {
                                                    border: '1px solid rgba(77, 92, 106, 0.12)',
                                                    boxSizing: 'border-box',
                                                },
                                            },
                                        },
                                    }}
                                >
                                    <InfoOutlinedIcon
                                        sx={{
                                            fontSize: '16px',
                                            color: Colors.gray[500],
                                            cursor: 'pointer',
                                        }}
                                    />
                                </Tooltip>
                            ) : null}
                        </Box>
                    )}
                    <Typography
                        sx={{
                            fontFamily: '"Open Sans", sans-serif',
                            fontWeight: 600,
                            fontSize: unit ? valueFontSize : '64px',
                            lineHeight: unit ? '40px' : 'normal',
                            fontStyle: 'normal',
                            color: '#353C44',
                            textAlign: 'center',
                            ...(unit ? {} : { fontFeatureSettings: "'liga' off, 'clig' off" }),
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
