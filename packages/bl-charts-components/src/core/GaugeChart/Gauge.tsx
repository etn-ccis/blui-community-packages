import React, { useMemo } from 'react';
import { Cell, PieChart, Pie, ResponsiveContainer } from 'recharts';
import { Box, Tooltip, Typography } from '@mui/material';
import { ListItemTag } from '@brightlayer-ui/react-components';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import * as Colors from '@brightlayer-ui/colors';
import { dataVisLightPalette } from '../../tokens/colors';

export type GaugeProps = {
    /** The current value to display on the gauge */
    value: number;
    /** Subtitle text displayed at the bottom center of the arc */
    subtitle?: React.ReactNode;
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
    /** Upper bound of the first threshold zone (default: 60) */
    thresholdWarningValue?: number;
    /** Upper bound of the second threshold zone (default: 80) */
    thresholdHealthyValue?: number;
    /** Color for values above 80% threshold (default: Colors.green[700]) */
    thresholdGreenColor?: string;
    /** Color for values between 61-80% threshold (default: Colors.yellow[500] '#F0CB2F') */
    thresholdYellowColor?: string;
    /** Color for values at or below 60% threshold (default: Colors.red[500]) */
    thresholdRedColor?: string;
};

const GuageChart: React.FC<GaugeProps> = ({
    value,
    subtitle,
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
    thresholdWarningValue = 60,
    thresholdHealthyValue = 80,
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
    const safeRange = max - min || 1;
    const clampedWarningValue = Math.min(Math.max(thresholdWarningValue, min), max);
    const clampedHealthyValue = Math.min(Math.max(thresholdHealthyValue, clampedWarningValue), max);
    const warningPercentage = ((clampedWarningValue - min) / safeRange) * 100;
    const healthyPercentage = ((clampedHealthyValue - min) / safeRange) * 100;

    // Determine arc color based on threshold mode
    const getThresholdColor = (): string => {
        if (normalizedValue > clampedHealthyValue) return thresholdGreenColor;
        if (normalizedValue > clampedWarningValue) return thresholdYellowColor;
        return thresholdRedColor;
    };

    const arcColor = isThreshold ? getThresholdColor() : color;

    // Determine default label for threshold mode
    const getThresholdLabel = (): string => {
        if (normalizedValue > clampedHealthyValue) return 'HEALTHY';
        if (normalizedValue > clampedWarningValue) return 'MEDIUM RISK';
        return 'HIGH RISK';
    };
    const getThresholdLabelBgColor = (): string => {
        if (normalizedValue > clampedHealthyValue) return `${thresholdGreenColor}1A`;
        if (normalizedValue > clampedWarningValue) return thresholdYellowColor;
        return thresholdRedColor;
    };
    const getThresholdLabelFontColor = (): string | undefined => {
        if (normalizedValue > clampedHealthyValue) return thresholdGreenColor;
        return undefined;
    };
    const displayLabel = label ?? (isThreshold ? getThresholdLabel() : undefined);
    const displayLabelBgColor = labelBackgroundColor ?? (isThreshold ? getThresholdLabelBgColor() : undefined);
    const displayLabelFontColor = labelFontColor ?? (isThreshold ? getThresholdLabelFontColor() : undefined);
    const displayTooltipText =
        tooltipText ??
        (isThreshold ? (
            <>
                {`High Risk: ${min}-${clampedWarningValue}`}
                <br />
                {`Medium Risk: ${clampedWarningValue + 1}-${clampedHealthyValue}`}
                <br />
                {`Healthy: ${clampedHealthyValue + 1}-${max}`}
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
            const gapSize = 0.5; // 0.5% gap
            const safeWarningPercentage = Math.max(warningPercentage, 0);
            const safeHealthyPercentage = Math.max(healthyPercentage, warningPercentage);
            const segments: Array<{ name: string; value: number; color: string }> = [];

            const zone1Size = Math.max(safeWarningPercentage - gapSize, 0);
            if (percentage <= zone1Size) {
                segments.push({ name: 'filled-1', value: percentage, color: arcColor });
                segments.push({
                    name: 'track-1',
                    value: zone1Size - percentage,
                    color: hexToRgba(thresholdRedColor, 0.15),
                });
            } else {
                segments.push({ name: 'filled-1', value: zone1Size, color: arcColor });
            }

            if (safeWarningPercentage > 0 && safeWarningPercentage < 100) {
                segments.push({ name: 'gap1', value: gapSize, color: trackColor });
            }

            const zone2Start = safeWarningPercentage;
            const zone2Size = Math.max(safeHealthyPercentage - zone2Start - gapSize, 0);
            if (percentage > zone2Start && percentage <= safeHealthyPercentage - gapSize) {
                segments.push({ name: 'filled-2', value: percentage - zone2Start, color: arcColor });
                segments.push({
                    name: 'track-2',
                    value: safeHealthyPercentage - gapSize - percentage,
                    color: hexToRgba(thresholdYellowColor, 0.15),
                });
            } else if (percentage > safeHealthyPercentage - gapSize) {
                segments.push({ name: 'filled-2', value: zone2Size, color: arcColor });
            } else {
                segments.push({ name: 'track-2', value: zone2Size, color: hexToRgba(thresholdYellowColor, 0.15) });
            }

            if (safeHealthyPercentage > 0 && safeHealthyPercentage < 100) {
                segments.push({ name: 'gap2', value: gapSize, color: trackColor });
            }

            const zone3Start = safeHealthyPercentage;
            const zone3Size = Math.max(100 - zone3Start, 0);
            if (percentage > zone3Start) {
                segments.push({ name: 'filled-3', value: percentage - zone3Start, color: arcColor });
                segments.push({
                    name: 'track-3',
                    value: 100 - percentage,
                    color: hexToRgba(thresholdGreenColor, 0.15),
                });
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
    }, [
        arcColor,
        healthyPercentage,
        isThreshold,
        percentage,
        thresholdGreenColor,
        thresholdRedColor,
        thresholdYellowColor,
        trackColor,
        warningPercentage,
    ]);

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
    const thresholdMinPosition = getThresholdLabelPosition(0);
    const thresholdWarningPosition = getThresholdLabelPosition(warningPercentage);
    const thresholdHealthyPosition = getThresholdLabelPosition(healthyPercentage);
    const thresholdMaxPosition = getThresholdLabelPosition(100);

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
                            left: `calc(50% - 120px + ${thresholdMinPosition.x}px)`,
                            top: `${thresholdMinPosition.y}px`,
                            transform: 'translate(-50%, -50%)',
                            fontSize: '12px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: '#6B7280',
                        }}
                    >
                        {min}
                    </Typography>
                    <Typography
                        sx={{
                            position: 'absolute',
                            left: `calc(50% - 120px + ${thresholdWarningPosition.x}px)`,
                            top: `${thresholdWarningPosition.y}px`,
                            transform: 'translate(-50%, -50%)',
                            fontSize: '12px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: '#6B7280',
                        }}
                    >
                        {clampedWarningValue}
                    </Typography>
                    <Typography
                        sx={{
                            position: 'absolute',
                            left: `calc(50% - 120px + ${thresholdHealthyPosition.x}px)`,
                            top: `${thresholdHealthyPosition.y}px`,
                            transform: 'translate(-50%, -50%)',
                            fontSize: '12px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: '#6B7280',
                        }}
                    >
                        {clampedHealthyValue}
                    </Typography>
                    <Typography
                        sx={{
                            position: 'absolute',
                            left: `calc(50% - 120px + ${thresholdMaxPosition.x}px)`,
                            top: `${thresholdMaxPosition.y}px`,
                            transform: 'translate(-50%, -50%)',
                            fontSize: '12px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: '#6B7280',
                        }}
                    >
                        {max}
                    </Typography>
                </>
            )}
            {(showValue || displayLabel || subtitle) && (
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
                    {showValue && (
                        <>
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
                        </>
                    )}
                    {subtitle ? (
                        <Typography
                            sx={{
                                fontFamily: 'Open Sans, sans-serif',
                                fontWeight: 400,
                                fontSize: '16px',
                                lineHeight: 'normal',
                                color: '#353C44',
                                textAlign: 'center',
                                mt: showValue ? 1.5 : 0,
                                transform: 'translateY(6px)',
                            }}
                        >
                            {subtitle}
                        </Typography>
                    ) : null}
                </Box>
            )}
        </Box>
    );
};

export default GuageChart;
