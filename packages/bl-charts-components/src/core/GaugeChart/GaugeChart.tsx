import React, { useMemo } from 'react';
import { Cell, PieChart, Pie, ResponsiveContainer } from 'recharts';
import { Box, Tooltip, Typography } from '@mui/material';
import { useTheme, useColorScheme } from '@mui/material/styles';
import { ListItemTag, ListItemTagProps } from '@brightlayer-ui/react-components';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import * as Colors from '@brightlayer-ui/colors';
import { dataVisLightPalette } from '../../tokens/colors';
import { GaugeChartProps } from '../..';

const GaugeChart: React.FC<GaugeChartProps> = ({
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
    valueFontSize,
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
    thresholdLabelVariant = 'scale',
    thresholdWarningValue = 60,
    thresholdHealthyValue = 80,
    thresholdGreenColor = Colors.green[700],
    thresholdYellowColor = Colors.yellow[500],
    thresholdRedColor = Colors.red[500],
}) => {
    const base = useTheme();
    // `theme.vars.palette` resolves colors to the active scheme via `var(--mui-palette-*)`;
    // `theme.palette` is always the default (light) scheme on a CSS-variables theme.
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const valueTextColor = isDarkMode ? Colors.white[500] : Colors.black[500];
    const thresholdScaleLabelColor = isDarkMode ? Colors.black[50] : '#353C44';
    const thresholdIntervalColor = isDarkMode ? '#11171D' : theme.palette.background.paper;
    const tooltipBgColor = isDarkMode ? '#1B2028' : Colors.white[50];
    const tooltipTextColor = isDarkMode ? Colors.black[50] : '#353C44';
    const tooltipBorderColor = isDarkMode ? 'rgba(245, 250, 255, 0.1)' : 'rgba(77, 92, 106, 0.12)';
    const tooltipBoxShadow = isDarkMode
        ? '0px 0px 2px rgba(0, 0, 0, 0.48), 0px 8px 16px rgba(0, 0, 0, 0.48), 0px 10px 32px rgba(0, 0, 0, 0.48)'
        : '0px 0px 1px rgba(0, 0, 0, 0.12), 0px 8px 8px rgba(0, 0, 0, 0.12), 0px 10px 16px rgba(0, 0, 0, 0.12)';

    // Normalize value between min and max
    const normalizedValue = Math.min(Math.max(value, min), max);
    const percentage = ((normalizedValue - min) / (max - min)) * 100;

    // Calculate arc span to determine text positioning
    const arcSpan = Math.abs(startAngle - endAngle);
    const isLargerThanSemiCircle = arcSpan > 180;
    const isSemiCircleOrLarger = arcSpan >= 180;
    const nonThresholdTrackColor = isDarkMode && !isThreshold && isSemiCircleOrLarger ? '#30363F' : trackColor;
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
    const SafeListItemTag = ListItemTag as unknown as React.ComponentType<ListItemTagProps>;

    const arcColor = isThreshold ? getThresholdColor() : color;

    // Determine default label for threshold mode
    const getThresholdLabel = (): string => {
        if (normalizedValue > clampedHealthyValue) return 'HEALTHY';
        if (normalizedValue > clampedWarningValue) return 'MEDIUM RISK';
        return 'HIGH RISK';
    };
    const healthyTagColor = isDarkMode ? Colors.green[200] : thresholdGreenColor;
    const healthyTagBgColor = isDarkMode ? `${Colors.green[500]}33` : `${thresholdGreenColor}1A`;
    const getThresholdLabelBgColor = (): string => {
        if (normalizedValue > clampedHealthyValue) return healthyTagBgColor;
        if (normalizedValue > clampedWarningValue) return thresholdYellowColor;
        return thresholdRedColor;
    };
    const getThresholdLabelFontColor = (): string | undefined => {
        if (normalizedValue > clampedHealthyValue) return healthyTagColor;
        return undefined;
    };
    const shouldShowInfoIcon = isThreshold && thresholdLabelVariant === 'info';
    const resolvedValueFontSize = valueFontSize ?? (isThreshold ? '64px' : '34px');
    const resolvedValueLineHeight = isThreshold ? 'normal' : '40px';
    const displayLabel = label ?? (isThreshold ? getThresholdLabel() : undefined);
    const displayLabelBgColor = labelBackgroundColor ?? (isThreshold ? getThresholdLabelBgColor() : undefined);
    const displayLabelFontColor = labelFontColor ?? (isThreshold ? getThresholdLabelFontColor() : undefined);
    const displayTooltipText =
        tooltipText ??
        (shouldShowInfoIcon ? (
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
                segments.push({ name: 'gap1', value: gapSize, color: thresholdIntervalColor });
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
                segments.push({ name: 'gap2', value: gapSize, color: thresholdIntervalColor });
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
            { name: 'track', value: 100 - percentage, color: nonThresholdTrackColor },
        ];
    }, [
        arcColor,
        healthyPercentage,
        isThreshold,
        nonThresholdTrackColor,
        percentage,
        thresholdGreenColor,
        thresholdRedColor,
        thresholdYellowColor,
        thresholdIntervalColor,
        warningPercentage,
    ]);

    // Calculate threshold label positions
    const shouldShowThresholdLabels = isThreshold && thresholdLabelVariant === 'scale';
    const containerWidth = 240;
    const getThresholdLabelPosition = (thresholdPercent: number): { x: number; y: number } => {
        const totalAngle = startAngle - endAngle;
        const angle = startAngle - (totalAngle * thresholdPercent) / 100;
        const angleRad = (angle * Math.PI) / 180;
        const radius = 134;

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
                '& .recharts-sector:focus, & .recharts-sector:focus-visible': {
                    outline: 'none',
                },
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
                        cornerRadius={1}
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
                            fontSize: '14px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: thresholdScaleLabelColor,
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
                            fontSize: '14px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: thresholdScaleLabelColor,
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
                            fontSize: '14px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: thresholdScaleLabelColor,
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
                            fontSize: '14px',
                            fontFamily: 'Open Sans, sans-serif',
                            fontWeight: 400,
                            color: thresholdScaleLabelColor,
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
                                  top: isThreshold ? '55%' : '50%',
                                  left: '50%',
                                  transform: 'translate(-50%, -50%)',
                              }
                            : {
                                  bottom: '0px',
                                  left: '50%',
                                  transform: 'translateX(-50%)',
                              }),
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                    }}
                >
                    {displayLabel && (
                        <Box
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                ...(isThreshold
                                    ? {
                                          position: 'absolute',
                                          bottom: '100%',
                                          left: '50%',
                                          transform: 'translateX(-50%)',
                                          mb: 0.5,
                                      }
                                    : {
                                          position: 'relative',
                                          mb: -0.5,
                                      }),
                            }}
                        >
                            <SafeListItemTag
                                label={displayLabel}
                                backgroundColor={displayLabelBgColor}
                                fontColor={displayLabelFontColor}
                            />
                            {displayTooltipText ? (
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        left: '100%',
                                        ml: 0.5,
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        display: 'inline-flex',
                                    }}
                                >
                                    <Tooltip
                                        title={displayTooltipText}
                                        arrow
                                        slotProps={{
                                            tooltip: {
                                                sx: {
                                                    bgcolor: tooltipBgColor,
                                                    color: tooltipTextColor,
                                                    border: `1px solid ${tooltipBorderColor}`,
                                                    boxShadow: tooltipBoxShadow,
                                                    fontFamily: 'Open Sans, sans-serif',
                                                    fontSize: '16px',
                                                    fontWeight: 400,
                                                    lineHeight: '24px',
                                                    p: '12px',
                                                },
                                            },
                                            arrow: {
                                                sx: {
                                                    color: tooltipBgColor,
                                                    '&:before': {
                                                        border: `1px solid ${tooltipBorderColor}`,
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
                                </Box>
                            ) : null}
                        </Box>
                    )}
                    {showValue && (
                        <>
                            <Typography
                                sx={{
                                    fontFamily: '"Open Sans", sans-serif',
                                    fontWeight: 600,
                                    fontSize: resolvedValueFontSize,
                                    lineHeight: resolvedValueLineHeight,
                                    fontStyle: 'normal',
                                    color: valueTextColor,
                                    textAlign: 'center',
                                    mt: isThreshold ? 0 : 1,
                                    ...(isThreshold ? { transform: 'translateY(-6px)' } : {}),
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
                                        color: valueTextColor,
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
                                color: valueTextColor,
                                textAlign: 'center',
                                whiteSpace: 'nowrap',
                                ...(isThreshold
                                    ? {
                                          position: 'absolute',
                                          top: '100%',
                                          left: '50%',
                                          transform: 'translateX(-50%)',
                                          mt: 1.5,
                                      }
                                    : {
                                          mt: showValue ? 1.5 : 0,
                                          transform: 'translateY(12px)',
                                      }),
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

export default GaugeChart;
