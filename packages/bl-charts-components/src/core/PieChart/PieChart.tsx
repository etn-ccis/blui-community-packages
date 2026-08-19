import React, { useState, useCallback } from 'react';
import { Box, unstable_composeClasses as composeClasses } from '@mui/material';
import { useTheme, useColorScheme } from '@mui/material/styles';
import { PieChart as RechartsPieChart, Pie, Tooltip, Cell, ResponsiveContainer, Sector } from 'recharts';
import { PieChartProps, SinglePointTooltipNoHeadingProps } from './types';
import { dataVisLightColors, dataVisDarkColors } from '../../tokens/colors';
import { chartMotion } from '../../tokens/motion';
import { cx } from '@emotion/css';
import pieChartClasses, { PieChartClassKey, getPieChartUtilityClass } from './PieChartClasses';
import { useCountUp } from '../shared/hooks';

const useUtilityClasses = (ownerState: PieChartProps): Record<PieChartClassKey, string> => {
    const { classes } = ownerState;

    const slots = {
        root: ['root'],
        chart: ['chart'],
        legend: ['legend'],
        legendItem: ['legendItem'],
        legendIcon: ['legendIcon'],
        legendLabel: ['legendLabel'],
        legendValue: ['legendValue'],
        legendUnits: ['legendUnits'],
        centralLabel: ['centralLabel'],
        centralUnit: ['centralUnit'],
    };

    return composeClasses(slots, getPieChartUtilityClass, classes);
};
const SinglePointTooltipNoHeading = ({ active, payload }: SinglePointTooltipNoHeadingProps): JSX.Element | null => {
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    if (active && payload && payload.length) {
        const item = payload[0];
        const tooltipLabelStyle: React.CSSProperties = {
            color: theme.palette.text.primary,
            fontFeatureSettings: "'liga' off, 'clig' off",
            fontFamily: 'Open Sans',
            fontSize: '16px',
            fontStyle: 'normal',
            lineHeight: 'normal',
        };
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    width: '260px',
                    minWidth: '180px',
                    padding: '16px 24px',
                    gap: '12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(77, 92, 106, 0.12)',
                    background: theme.palette.background.paper,
                    boxShadow: isDarkMode
                        ? '0 0 2px 0 rgba(0, 0, 0, 0.48), 0 8px 16px 0 rgba(0, 0, 0, 0.48), 0 10px 32px 0 rgba(0, 0, 0, 0.48)'
                        : '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 8px 16px 0 rgba(0, 0, 0, 0.12), 0 10px 32px 0 rgba(0, 0, 0, 0.12)',
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        alignSelf: 'stretch',
                    }}
                >
                    {/* Left: dot + label */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Box
                            sx={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                backgroundColor: item.payload?.fill,
                                flexShrink: 0,
                            }}
                        />
                        <span style={{ ...tooltipLabelStyle, fontWeight: 400, maxWidth: '160px' }}>{item.name}</span>
                    </Box>
                    {/* Right: value + unit */}
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <span style={{ ...tooltipLabelStyle, fontWeight: 600 }}>
                            {typeof item.value === 'number' ? item.value.toLocaleString() : item.value}
                        </span>
                        {item.payload?.unit && (
                            <>
                                <Box sx={{ width: '4px', height: '4px', flexShrink: 0 }} />
                                <span style={{ ...tooltipLabelStyle, fontWeight: 300 }}>{item.payload.unit}</span>
                            </>
                        )}
                    </Box>
                </Box>
            </Box>
        );
    }
    return null;
};

const HighlightPieChartSegment = (shapeProps: any): JSX.Element => {
    const { cx: cxProp, cy: cyProp, innerRadius, outerRadius, startAngle, endAngle, fill, color } = shapeProps;
    const base = useTheme();
    // `theme.vars.palette` resolves colors to the active scheme via `var(--mui-palette-*)`.
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };

    return (
        <Sector
            cx={cxProp}
            cy={cyProp}
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            startAngle={startAngle}
            endAngle={endAngle}
            fill={`${color || fill}D8`}
            stroke={theme.palette.background.paper}
            strokeWidth={2}
            style={{ cursor: 'pointer' }}
        />
    );
};

export const PieChart: React.FC<PieChartProps> = (props) => {
    const {
        data,
        size = 'large',
        legendPosition = 'right',
        variant = 'pie',
        legendValueOrientation = null,
        showLegendValue = false,
        showLegendPercentage = false,
        tooltip = true,
        hideCentralValue = false,
        // Legend overrides
        maxLegendItems,
        formatLegendLabel,
        formatLegendValue,
        formatLegendPercentage,
        // Slice overrides
        maxSlices,
        sliceValueAccessor,
        // Ring center overrides
        centralValue,
        centralUnitPrefix = false,
        centralUnit,
        classes,
        className,
        sx,
        ...OtherProps
    } = props;
    const generatedClasses = useUtilityClasses(props);
    const isRing = variant === 'ring';
    const isHorizontalValues = legendValueOrientation === 'horizontal';
    const isVerticalValues = legendValueOrientation === 'vertical';
    const shouldShowLegendValue = showLegendValue;
    const shouldShowLegendPercentage = showLegendPercentage;
    const fontSize = '16px';
    const base = useTheme();
    const theme = { ...base, palette: base.vars?.palette ?? base.palette };
    const { mode, systemMode } = useColorScheme();
    const isDarkMode = ((mode === 'system' ? systemMode : mode) ?? base.palette.mode) === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;
    const legendTextColor = theme.palette.text.primary;

    // Resolve each item's color upfront so it flows through to tooltip payload.
    // Apply sliceValueAccessor if provided, then cap to maxSlices.
    const allEnrichedData = data.map((item, index) => ({
        ...item,
        value: sliceValueAccessor ? sliceValueAccessor(item, index) : item.value,
        fill: item.color ?? colorPalette[index % colorPalette.length],
    }));
    const enrichedData = maxSlices !== undefined ? allEnrichedData.slice(0, Math.max(0, maxSlices)) : allEnrichedData;

    // Legend items may be further capped independently of slices
    const legendData = maxLegendItems !== undefined ? enrichedData.slice(0, Math.max(0, maxLegendItems)) : enrichedData;

    const sizeConfig = {
        large: { pieDiameter: 260, containerW: '492px', containerH: '320px', padding: '24px 40px', gap: '40px' },
        medium: { pieDiameter: 200, containerW: '392px', containerH: '260px', padding: '20px 32px', gap: '32px' },
        small: { pieDiameter: 160, containerW: '320px', containerH: '208px', padding: '16px 24px', gap: '24px' },
    };
    const { pieDiameter, containerW, containerH, padding, gap } = sizeConfig[size];

    const legendColumnThreshold = size === 'large' ? 12 : size === 'medium' ? 10 : 8;
    const legendColumnCount = legendData.length > legendColumnThreshold ? 3 : 2;

    const verticalLegendGridStyle: React.CSSProperties = {
        display: 'inline-grid',
        gridTemplateColumns: `repeat(${legendColumnCount}, 120px)`,
        columnGap: '36px',
        rowGap: '36px',
    };
    const verticalLegendItemWidth = '120px';
    const legendStableMinWidth = '332px';
    const pieRadius = pieDiameter / 2;
    const showLegend = legendPosition !== 'none';
    const shouldUseContentWidth = showLegend;
    const total = enrichedData.reduce((sum, item) => sum + item.value, 0);

    // In label-only mode, center a single legend column (Figma spacing),
    // but top-align when items wrap into multiple columns so each column starts on row 1.
    const contentHeightBySize = { large: 272, medium: 220, small: 176 } as const;
    const defaultLegendItemHeight = 24;
    const defaultLegendItemGap = 24;
    const maxDefaultLegendItemsPerColumn = Math.floor(
        (contentHeightBySize[size] + defaultLegendItemGap) / (defaultLegendItemHeight + defaultLegendItemGap)
    );
    const willDefaultLegendWrap = legendData.length > maxDefaultLegendItemsPerColumn;
    const defaultLegendJustifyContent = willDefaultLegendWrap ? 'flex-start' : 'center';

    // ── Ring center label resolution ──────────────────────────────────────────
    const isCenterHidden = hideCentralValue || centralValue === null;
    const resolvedCenterUnit =
        isRing && !isCenterHidden ? (centralUnit ?? enrichedData[0]?.unit ?? undefined) : undefined;
    const numericCenterValue = centralValue !== undefined && centralValue !== null ? centralValue : total;
    const shouldAnimateCenterValue = isRing && !isCenterHidden && typeof numericCenterValue === 'number';
    const { rawValue: animatedCenterRawValue } = useCountUp({
        target: typeof numericCenterValue === 'number' ? numericCenterValue : 0,
        duration: chartMotion.duration.dataEntry,
        disabled: !shouldAnimateCenterValue,
    });
    // Use the user's locale (matching legend values) instead of the hook's fixed 'en-US' formatting.
    const resolvedCenterDisplayValue =
        shouldAnimateCenterValue && typeof numericCenterValue === 'number'
            ? animatedCenterRawValue.toLocaleString()
            : String(numericCenterValue);

    // Keep the ring sweep and the center count-up in lockstep by driving the end angle from the
    // count-up progress instead of using Recharts' independent entry animation.
    const shouldDriveRingSweep = shouldAnimateCenterValue;
    const ringSweepProgress =
        !shouldDriveRingSweep || numericCenterValue === 0
            ? 1
            : Math.min(Math.max(animatedCenterRawValue / numericCenterValue, 0), 1);
    const resolvedEndAngle = shouldDriveRingSweep ? 90 - 360 * ringSweepProgress : -270;

    // ── Legend helper: resolve label / value / percentage for one item ────────
    const getLegendLabel = (item: (typeof enrichedData)[number], index: number): React.ReactNode => {
        if (formatLegendLabel) {
            const custom = formatLegendLabel({ item, index, total });
            if (custom !== undefined) return custom;
        }
        return item.name;
    };

    const getLegendValue = (item: (typeof enrichedData)[number], index: number): string | null => {
        if (formatLegendValue) return formatLegendValue({ item, index, total });
        return item.value.toLocaleString();
    };

    const getLegendPercentage = (item: (typeof enrichedData)[number], index: number): string | null => {
        if (formatLegendPercentage) return formatLegendPercentage({ item, index, total });
        return String(Math.round((item.value / total) * 100));
    };

    const renderChannelValue = (value: string, unit?: string): JSX.Element => (
        <Box style={{ display: 'flex', alignItems: 'center' }}>
            <span
                className={cx(pieChartClasses.legendValue, generatedClasses.legendValue)}
                style={{
                    color: legendTextColor,
                    fontSize,
                    fontStyle: 'normal',
                    fontWeight: 600,
                    lineHeight: 'normal',
                    fontFeatureSettings: "'liga' off, 'clig' off",
                    whiteSpace: 'nowrap',
                }}
            >
                {value}
            </span>
            {unit && (
                <>
                    <Box style={{ width: '4px', height: '4px', flexShrink: 0 }} />
                    <span
                        className={cx(pieChartClasses.legendUnits, generatedClasses.legendUnits)}
                        style={{
                            color: legendTextColor,
                            fontSize,
                            fontStyle: 'normal',
                            fontWeight: 300,
                            lineHeight: 'normal',
                            fontFeatureSettings: "'liga' off, 'clig' off",
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {unit}
                    </span>
                </>
            )}
        </Box>
    );

    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const onMouseOver = useCallback((_: any, index: number) => {
        setActiveIndex(index);
    }, []);
    const onMouseLeave = useCallback(() => {
        setActiveIndex(null);
    }, []);

    return (
        <Box
            style={{
                fontFamily: 'Open Sans',
                display: 'flex',
                width: shouldUseContentWidth ? 'max-content' : containerW,
                minWidth: undefined,
                maxWidth: '100%',
                height: isVerticalValues ? undefined : containerH,
                minHeight: containerH,
                padding,
                justifyContent: 'center',
                alignItems: 'flex-start',
                gap,
                boxSizing: 'border-box',
            }}
            className={cx(pieChartClasses.root, generatedClasses.root, 'pieChartContainer', className)}
            data-testid="pie-chart"
            sx={sx}
            {...OtherProps}
        >
            {showLegend && legendPosition === 'left' && (
                <Box
                    className={cx(pieChartClasses.legend, generatedClasses.legend)}
                    style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        height: `${pieDiameter}px`,
                        minWidth: legendStableMinWidth,
                        gap: '24px',
                        alignSelf: 'stretch',
                        justifyContent: 'flex-start',
                    }}
                >
                    {isVerticalValues ? (
                        /* Vertical: each item stacks name above value */
                        shouldShowLegendPercentage ? (
                            /* Grid variant: 2 columns, fit-content, gap 36px, with percentage row */
                            <Box style={verticalLegendGridStyle}>
                                {legendData.map((item, index) => (
                                    <Box
                                        key={`legend-left-${item.name}`}
                                        className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                            alignItems: 'flex-start',
                                            ...(verticalLegendItemWidth ? { width: verticalLegendItemWidth } : {}),
                                        }}
                                    >
                                        <Box
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '4px',
                                                height: '24px',
                                                width: '100%',
                                            }}
                                        >
                                            <Box
                                                className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                                style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '50%',
                                                    backgroundColor: item.fill,
                                                    flexShrink: 0,
                                                }}
                                            />
                                            <span
                                                className={cx(
                                                    pieChartClasses.legendLabel,
                                                    generatedClasses.legendLabel
                                                )}
                                                style={{
                                                    color: legendTextColor,
                                                    fontSize,
                                                    fontStyle: 'normal',
                                                    fontWeight: 400,
                                                    lineHeight: 'normal',
                                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                                    whiteSpace: 'nowrap',
                                                    maxWidth: '160px',
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {getLegendLabel(item, index)}
                                            </span>
                                        </Box>
                                        {((): JSX.Element | null => {
                                            if (!shouldShowLegendValue) return null;
                                            const v = getLegendValue(item, index);
                                            return v !== null ? (
                                                <Box
                                                    style={{
                                                        display: 'flex',
                                                        height: '24px',
                                                        paddingLeft: '16px',
                                                        alignItems: 'center',
                                                        alignSelf: 'stretch',
                                                    }}
                                                >
                                                    {renderChannelValue(v, item.unit)}
                                                </Box>
                                            ) : null;
                                        })()}
                                        {((): JSX.Element | null => {
                                            if (!shouldShowLegendPercentage) return null;
                                            const p = getLegendPercentage(item, index);
                                            return p !== null ? (
                                                <Box
                                                    style={{
                                                        display: 'flex',
                                                        height: '24px',
                                                        paddingLeft: '16px',
                                                        alignItems: 'center',
                                                        alignSelf: 'stretch',
                                                    }}
                                                >
                                                    {renderChannelValue(p, '%')}
                                                </Box>
                                            ) : null;
                                        })()}
                                    </Box>
                                ))}
                            </Box>
                        ) : shouldShowLegendValue ? (
                            /* Value-only vertical layout: 2 columns, auto-switch to 3 by threshold */
                            <Box style={verticalLegendGridStyle}>
                                {legendData.map((item, index) => (
                                    <Box
                                        key={`legend-left-${item.name}`}
                                        className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                            alignItems: 'flex-start',
                                            ...(verticalLegendItemWidth ? { width: verticalLegendItemWidth } : {}),
                                        }}
                                    >
                                        <Box
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                height: '24px',
                                                width: '100%',
                                            }}
                                        >
                                            <Box
                                                className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                                style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '50%',
                                                    backgroundColor: item.fill,
                                                    flexShrink: 0,
                                                }}
                                            />
                                            <span
                                                className={cx(
                                                    pieChartClasses.legendLabel,
                                                    generatedClasses.legendLabel
                                                )}
                                                style={{
                                                    color: legendTextColor,
                                                    fontSize,
                                                    fontStyle: 'normal',
                                                    fontWeight: 400,
                                                    lineHeight: 'normal',
                                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                                    whiteSpace: 'nowrap',
                                                    maxWidth: '160px',
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {getLegendLabel(item, index)}
                                            </span>
                                        </Box>
                                        {((): JSX.Element | null => {
                                            const v = getLegendValue(item, index);
                                            return v !== null ? (
                                                <Box
                                                    style={{
                                                        display: 'flex',
                                                        height: '24px',
                                                        paddingLeft: '16px',
                                                        alignItems: 'center',
                                                        alignSelf: 'stretch',
                                                    }}
                                                >
                                                    {renderChannelValue(v, item.unit)}
                                                </Box>
                                            ) : null;
                                        })()}
                                    </Box>
                                ))}
                            </Box>
                        ) : (
                            /* Default: single column */
                            <Box
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '24px',
                                    alignItems: 'flex-start',
                                    alignSelf: 'stretch',
                                    justifyContent: defaultLegendJustifyContent,
                                }}
                            >
                                {legendData.map((item, index) => (
                                    <Box
                                        key={`legend-left-${item.name}`}
                                        className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                            alignItems: 'flex-start',
                                        }}
                                    >
                                        <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Box
                                                className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                                style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '50%',
                                                    backgroundColor: item.fill,
                                                    flexShrink: 0,
                                                }}
                                            />
                                            <span
                                                className={cx(
                                                    pieChartClasses.legendLabel,
                                                    generatedClasses.legendLabel
                                                )}
                                                style={{
                                                    color: legendTextColor,
                                                    fontSize,
                                                    fontStyle: 'normal',
                                                    fontWeight: 400,
                                                    lineHeight: 'normal',
                                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                                    maxWidth: '160px',
                                                }}
                                            >
                                                {getLegendLabel(item, index)}
                                            </span>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        )
                    ) : isHorizontalValues ? (
                        legendColumnCount === 3 ? (
                            <Box
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                                    rowGap: '32px',
                                    columnGap: '40px',
                                    alignContent: 'flex-start',
                                    alignItems: 'flex-start',
                                    alignSelf: 'stretch',
                                    justifyContent: 'flex-start',
                                    width: '100%',
                                }}
                            >
                                {legendData.map((item, index) => (
                                    <Box
                                        key={`legend-left-${item.name}`}
                                        className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                        style={{ display: 'flex', alignItems: 'center', gap: '24px', height: '24px' }}
                                    >
                                        <Box
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                width: '140px',
                                                flexShrink: 0,
                                            }}
                                        >
                                            <Box
                                                className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                                style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '50%',
                                                    backgroundColor: item.fill,
                                                    flexShrink: 0,
                                                }}
                                            />
                                            <span
                                                className={cx(
                                                    pieChartClasses.legendLabel,
                                                    generatedClasses.legendLabel
                                                )}
                                                style={{
                                                    color: legendTextColor,
                                                    fontSize,
                                                    fontStyle: 'normal',
                                                    fontWeight: 400,
                                                    lineHeight: 'normal',
                                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                }}
                                            >
                                                {getLegendLabel(item, index)}
                                            </span>
                                        </Box>
                                        {((): JSX.Element | null => {
                                            if (!shouldShowLegendValue) return null;
                                            const v = getLegendValue(item, index);
                                            return v !== null ? (
                                                <Box
                                                    style={{
                                                        flexShrink: 0,
                                                        width: '88px',
                                                        display: 'flex',
                                                        justifyContent: 'flex-end',
                                                    }}
                                                >
                                                    {renderChannelValue(v, item.unit)}
                                                </Box>
                                            ) : null;
                                        })()}
                                        {((): JSX.Element | null => {
                                            if (!shouldShowLegendPercentage) return null;
                                            const p = getLegendPercentage(item, index);
                                            return p !== null ? (
                                                <Box
                                                    style={{
                                                        flexShrink: 0,
                                                        width: '56px',
                                                        display: 'flex',
                                                        justifyContent: 'flex-end',
                                                    }}
                                                >
                                                    {renderChannelValue(p, '%')}
                                                </Box>
                                            ) : null;
                                        })()}
                                    </Box>
                                ))}
                            </Box>
                        ) : (
                            /* Rows wrap into a second column group when container height is exceeded */
                            <Box
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    flexWrap: 'wrap',
                                    rowGap: '32px',
                                    columnGap: '40px',
                                    alignContent: 'flex-start',
                                    alignItems: 'flex-start',
                                    alignSelf: 'stretch',
                                    justifyContent: 'flex-start',
                                }}
                            >
                                {legendData.map((item, index) => (
                                    <Box
                                        key={`legend-left-${item.name}`}
                                        className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                        style={{ display: 'flex', alignItems: 'center', gap: '24px', height: '24px' }}
                                    >
                                        <Box
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                width: '140px',
                                                flexShrink: 0,
                                            }}
                                        >
                                            <Box
                                                className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                                style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '50%',
                                                    backgroundColor: item.fill,
                                                    flexShrink: 0,
                                                }}
                                            />
                                            <span
                                                className={cx(
                                                    pieChartClasses.legendLabel,
                                                    generatedClasses.legendLabel
                                                )}
                                                style={{
                                                    color: legendTextColor,
                                                    fontSize,
                                                    fontStyle: 'normal',
                                                    fontWeight: 400,
                                                    lineHeight: 'normal',
                                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                }}
                                            >
                                                {getLegendLabel(item, index)}
                                            </span>
                                        </Box>
                                        {((): JSX.Element | null => {
                                            if (!shouldShowLegendValue) return null;
                                            const v = getLegendValue(item, index);
                                            return v !== null ? (
                                                <Box
                                                    style={{
                                                        flexShrink: 0,
                                                        width: '88px',
                                                        display: 'flex',
                                                        justifyContent: 'flex-end',
                                                    }}
                                                >
                                                    {renderChannelValue(v, item.unit)}
                                                </Box>
                                            ) : null;
                                        })()}
                                        {((): JSX.Element | null => {
                                            if (!shouldShowLegendPercentage) return null;
                                            const p = getLegendPercentage(item, index);
                                            return p !== null ? (
                                                <Box
                                                    style={{
                                                        flexShrink: 0,
                                                        width: '56px',
                                                        display: 'flex',
                                                        justifyContent: 'flex-end',
                                                    }}
                                                >
                                                    {renderChannelValue(p, '%')}
                                                </Box>
                                            ) : null;
                                        })()}
                                    </Box>
                                ))}
                            </Box>
                        )
                    ) : legendColumnCount === 3 ? (
                        <Box
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                                gap: '24px',
                                alignContent: 'flex-start',
                                alignItems: 'flex-start',
                                alignSelf: 'stretch',
                                justifyContent: 'flex-start',
                                width: '100%',
                            }}
                        >
                            {legendData.map((item, index) => (
                                <Box
                                    key={`legend-left-${item.name}`}
                                    className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        minHeight: '24px',
                                        minWidth: 0,
                                    }}
                                >
                                    <Box
                                        className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                        style={{
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            backgroundColor: item.fill,
                                            flexShrink: 0,
                                        }}
                                    />
                                    <span
                                        className={cx(pieChartClasses.legendLabel, generatedClasses.legendLabel)}
                                        style={{
                                            color: legendTextColor,
                                            fontSize,
                                            fontStyle: 'normal',
                                            fontWeight: 400,
                                            lineHeight: 'normal',
                                            fontFeatureSettings: "'liga' off, 'clig' off",
                                            maxWidth: '160px',
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        {getLegendLabel(item, index)}
                                    </span>
                                </Box>
                            ))}
                        </Box>
                    ) : (
                        <Box
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                flexWrap: 'wrap',
                                gap: '24px',
                                alignContent: 'flex-start',
                                alignItems: 'flex-start',
                                alignSelf: 'stretch',
                                justifyContent: defaultLegendJustifyContent,
                            }}
                        >
                            {legendData.map((item, index) => (
                                <Box
                                    key={`legend-left-${item.name}`}
                                    className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                    style={{ display: 'flex', alignItems: 'center', gap: '8px', minHeight: '24px' }}
                                >
                                    <Box
                                        className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                        style={{
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            backgroundColor: item.fill,
                                            flexShrink: 0,
                                        }}
                                    />
                                    <span
                                        className={cx(pieChartClasses.legendLabel, generatedClasses.legendLabel)}
                                        style={{
                                            color: legendTextColor,
                                            fontSize,
                                            fontStyle: 'normal',
                                            fontWeight: 400,
                                            lineHeight: 'normal',
                                            fontFeatureSettings: "'liga' off, 'clig' off",
                                            maxWidth: '160px',
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        {getLegendLabel(item, index)}
                                    </span>
                                </Box>
                            ))}
                        </Box>
                    )}
                </Box>
            )}
            <Box
                className={cx(pieChartClasses.chart, generatedClasses.chart)}
                style={{
                    width: `${pieDiameter}px`,
                    height: `${pieDiameter}px`,
                    maxWidth: `${pieDiameter}px`,
                    maxHeight: `${pieDiameter}px`,
                    flexShrink: 0,
                    position: 'relative',
                }}
                sx={{
                    '& path:focus, & path:focus-visible, & g:focus, & g:focus-visible': {
                        outline: 'none',
                    },
                }}
            >
                <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                        <Pie
                            {...({ activeIndex: activeIndex ?? undefined } as any)}
                            data={enrichedData}
                            startAngle={90}
                            endAngle={resolvedEndAngle}
                            activeShape={HighlightPieChartSegment}
                            onMouseOver={onMouseOver}
                            onMouseLeave={onMouseLeave}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            innerRadius={isRing ? pieRadius * 0.7538 : 0}
                            outerRadius={pieRadius}
                            isAnimationActive={!shouldDriveRingSweep}
                            animationDuration={chartMotion.duration.dataEntry}
                            animationEasing={chartMotion.easing.dataEntry}
                            style={{ cursor: 'pointer' }}
                        >
                            {enrichedData.map((sector, index) => (
                                <Cell
                                    key={`${sector.name}-${index}`}
                                    fill={sector.fill}
                                    stroke={theme.palette.background.paper}
                                    strokeWidth={2}
                                />
                            ))}
                        </Pie>
                        {tooltip && (
                            <Tooltip
                                content={(tooltipProps: any) => <SinglePointTooltipNoHeading {...tooltipProps} />}
                                wrapperStyle={{ outline: 'none', zIndex: 10 }}
                            />
                        )}
                        <style>
                            {`
                                .smallAxis {
                                    max-width: 320px;
                                }
                                .mediumAxis {
                                    max-width: 420px;
                                }
                                .largeAxis {
                                    max-width: 960px;
                                }
                                .pieChartTooltip {
                                    display: flex;
                                    flex-direction: row;
                                    padding: 16px;
                                    gap: 8px;
                                    background: #ffffff;
                                    box-shadow:
                                        0px 2px 1px -1px rgba(0, 0, 0, 0.2),
                                        0px 1px 1px rgba(0, 0, 0, 0.14),
                                        0px 1px 3px rgba(0, 0, 0, 0.12);
                                    border-radius: 4px;
                                    font-family: "Open Sans";
                                    font-style: normal;
                                    font-weight: 400;
                                    font-size: 14px;
                                    line-height: 20px;
                                    color: #424e54;
                                }
                                    .circle {
                                    display: flex;
                                    width: 20px;
                                    height: 20px;
                                    background-color: green;
                                    border-radius: 50%;
                                }
                                .recharts-sector:focus,
                                .recharts-sector:focus-visible {
                                    outline: none;
                                }
                            `}
                        </style>
                    </RechartsPieChart>
                </ResponsiveContainer>
                {isRing && !isCenterHidden && resolvedCenterDisplayValue && (
                    <Box
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            pointerEvents: 'none',
                            maxWidth: `${pieRadius * 0.7538 * 2 * 0.85}px`,
                            textAlign: 'center',
                            zIndex: 1,
                        }}
                    >
                        {resolvedCenterUnit && centralUnitPrefix && (
                            <span
                                className={cx(pieChartClasses.centralUnit, generatedClasses.centralUnit)}
                                style={{
                                    color: theme.palette.text.primary,
                                    fontFamily: 'Open Sans',
                                    fontSize: size === 'large' ? '20px' : size === 'medium' ? '16px' : '14px',
                                    fontWeight: 300,
                                    lineHeight: 'normal',
                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                {resolvedCenterUnit}
                            </span>
                        )}
                        <span
                            className={cx(pieChartClasses.centralLabel, generatedClasses.centralLabel)}
                            style={{
                                color: theme.palette.text.primary,
                                fontFamily: 'Open Sans',
                                fontSize: size === 'large' ? '34px' : size === 'medium' ? '26px' : '20px',
                                fontWeight: 600,
                                lineHeight: 'normal',
                                fontFeatureSettings: "'liga' off, 'clig' off",
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {resolvedCenterDisplayValue}
                        </span>
                        {resolvedCenterUnit && !centralUnitPrefix && (
                            <span
                                className={cx(pieChartClasses.centralUnit, generatedClasses.centralUnit)}
                                style={{
                                    color: theme.palette.text.primary,
                                    fontFamily: 'Open Sans',
                                    fontSize: size === 'large' ? '20px' : size === 'medium' ? '16px' : '14px',
                                    fontWeight: 300,
                                    lineHeight: 'normal',
                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                {resolvedCenterUnit}
                            </span>
                        )}
                    </Box>
                )}
            </Box>
            {showLegend && legendPosition === 'right' && (
                <Box
                    className={cx(pieChartClasses.legend, generatedClasses.legend)}
                    style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        height: `${pieDiameter}px`,
                        minWidth: legendStableMinWidth,
                        gap: '24px',
                        alignSelf: 'stretch',
                        justifyContent: 'flex-start',
                    }}
                >
                    {isVerticalValues ? (
                        /* Vertical: each item stacks name above value */
                        shouldShowLegendPercentage ? (
                            /* Grid variant: 2 columns, fit-content, gap 36px, with percentage row */
                            <Box style={verticalLegendGridStyle}>
                                {legendData.map((item, index) => (
                                    <Box
                                        key={`legend-right-${item.name}`}
                                        className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                            alignItems: 'flex-start',
                                            ...(verticalLegendItemWidth ? { width: verticalLegendItemWidth } : {}),
                                        }}
                                    >
                                        <Box
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                height: '24px',
                                                width: '100%',
                                            }}
                                        >
                                            <Box
                                                className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                                style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '50%',
                                                    backgroundColor: item.fill,
                                                    flexShrink: 0,
                                                }}
                                            />
                                            <span
                                                className={cx(
                                                    pieChartClasses.legendLabel,
                                                    generatedClasses.legendLabel
                                                )}
                                                style={{
                                                    color: legendTextColor,
                                                    fontSize,
                                                    fontStyle: 'normal',
                                                    fontWeight: 400,
                                                    lineHeight: 'normal',
                                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                                    whiteSpace: 'nowrap',
                                                    maxWidth: '160px',
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {getLegendLabel(item, index)}
                                            </span>
                                        </Box>
                                        {((): JSX.Element | null => {
                                            if (!shouldShowLegendValue) return null;
                                            const v = getLegendValue(item, index);
                                            return v !== null ? (
                                                <Box
                                                    style={{
                                                        display: 'flex',
                                                        height: '24px',
                                                        paddingLeft: '16px',
                                                        alignItems: 'center',
                                                        alignSelf: 'stretch',
                                                    }}
                                                >
                                                    {renderChannelValue(v, item.unit)}
                                                </Box>
                                            ) : null;
                                        })()}
                                        {((): JSX.Element | null => {
                                            if (!shouldShowLegendPercentage) return null;
                                            const p = getLegendPercentage(item, index);
                                            return p !== null ? (
                                                <Box
                                                    style={{
                                                        display: 'flex',
                                                        height: '24px',
                                                        paddingLeft: '16px',
                                                        alignItems: 'center',
                                                        alignSelf: 'stretch',
                                                    }}
                                                >
                                                    {renderChannelValue(p, '%')}
                                                </Box>
                                            ) : null;
                                        })()}
                                    </Box>
                                ))}
                            </Box>
                        ) : shouldShowLegendValue ? (
                            /* Value-only vertical layout: 2 columns, auto-switch to 3 by threshold */
                            <Box style={verticalLegendGridStyle}>
                                {legendData.map((item, index) => (
                                    <Box
                                        key={`legend-right-${item.name}`}
                                        className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                            alignItems: 'flex-start',
                                            ...(verticalLegendItemWidth ? { width: verticalLegendItemWidth } : {}),
                                        }}
                                    >
                                        <Box
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                height: '24px',
                                                width: '100%',
                                            }}
                                        >
                                            <Box
                                                className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                                style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '50%',
                                                    backgroundColor: item.fill,
                                                    flexShrink: 0,
                                                }}
                                            />
                                            <span
                                                className={cx(
                                                    pieChartClasses.legendLabel,
                                                    generatedClasses.legendLabel
                                                )}
                                                style={{
                                                    color: legendTextColor,
                                                    fontSize,
                                                    fontStyle: 'normal',
                                                    fontWeight: 400,
                                                    lineHeight: 'normal',
                                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                                    whiteSpace: 'nowrap',
                                                    maxWidth: '160px',
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {getLegendLabel(item, index)}
                                            </span>
                                        </Box>
                                        {((): JSX.Element | null => {
                                            const v = getLegendValue(item, index);
                                            return v !== null ? (
                                                <Box
                                                    style={{
                                                        display: 'flex',
                                                        height: '24px',
                                                        paddingLeft: '16px',
                                                        alignItems: 'center',
                                                        alignSelf: 'stretch',
                                                    }}
                                                >
                                                    {renderChannelValue(v, item.unit)}
                                                </Box>
                                            ) : null;
                                        })()}
                                    </Box>
                                ))}
                            </Box>
                        ) : (
                            /* Default: single column, label only */
                            <Box
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '24px',
                                    alignItems: 'flex-start',
                                    alignSelf: 'stretch',
                                    justifyContent: defaultLegendJustifyContent,
                                }}
                            >
                                {legendData.map((item, index) => (
                                    <Box
                                        key={`legend-right-${item.name}`}
                                        className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                            alignItems: 'flex-start',
                                        }}
                                    >
                                        <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Box
                                                className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                                style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '50%',
                                                    backgroundColor: item.fill,
                                                    flexShrink: 0,
                                                }}
                                            />
                                            <span
                                                className={cx(
                                                    pieChartClasses.legendLabel,
                                                    generatedClasses.legendLabel
                                                )}
                                                style={{
                                                    color: legendTextColor,
                                                    fontSize,
                                                    fontStyle: 'normal',
                                                    fontWeight: 400,
                                                    lineHeight: 'normal',
                                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                                    maxWidth: '160px',
                                                }}
                                            >
                                                {getLegendLabel(item, index)}
                                            </span>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        )
                    ) : isHorizontalValues ? (
                        /* Rows wrap into a second column group when container height is exceeded */
                        <Box
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                flexWrap: 'wrap',
                                rowGap: '32px',
                                columnGap: '40px',
                                alignContent: 'flex-start',
                                alignItems: 'flex-start',
                                alignSelf: 'stretch',
                                justifyContent: 'flex-start',
                            }}
                        >
                            {legendData.map((item, index) => (
                                <Box
                                    key={`legend-right-${item.name}`}
                                    className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                    style={{ display: 'flex', alignItems: 'center', gap: '24px', height: '24px' }}
                                >
                                    <Box
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            width: '140px',
                                            flexShrink: 0,
                                        }}
                                    >
                                        <Box
                                            className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                            style={{
                                                width: '12px',
                                                height: '12px',
                                                borderRadius: '50%',
                                                backgroundColor: item.fill,
                                                flexShrink: 0,
                                            }}
                                        />
                                        <span
                                            className={cx(pieChartClasses.legendLabel, generatedClasses.legendLabel)}
                                            style={{
                                                color: legendTextColor,
                                                fontSize,
                                                fontStyle: 'normal',
                                                fontWeight: 400,
                                                lineHeight: 'normal',
                                                fontFeatureSettings: "'liga' off, 'clig' off",
                                                whiteSpace: 'nowrap',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                            }}
                                        >
                                            {getLegendLabel(item, index)}
                                        </span>
                                    </Box>
                                    {((): JSX.Element | null => {
                                        if (!shouldShowLegendValue) return null;
                                        const v = getLegendValue(item, index);
                                        return v !== null ? (
                                            <Box
                                                style={{
                                                    flexShrink: 0,
                                                    width: '88px',
                                                    display: 'flex',
                                                    justifyContent: 'flex-end',
                                                }}
                                            >
                                                {renderChannelValue(v, item.unit)}
                                            </Box>
                                        ) : null;
                                    })()}
                                    {((): JSX.Element | null => {
                                        if (!shouldShowLegendPercentage) return null;
                                        const p = getLegendPercentage(item, index);
                                        return p !== null ? (
                                            <Box
                                                style={{
                                                    flexShrink: 0,
                                                    width: '56px',
                                                    display: 'flex',
                                                    justifyContent: 'flex-end',
                                                }}
                                            >
                                                {renderChannelValue(p, '%')}
                                            </Box>
                                        ) : null;
                                    })()}
                                </Box>
                            ))}
                        </Box>
                    ) : (
                        <Box
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                flexWrap: 'wrap',
                                gap: '24px',
                                alignContent: 'flex-start',
                                alignItems: 'flex-start',
                                alignSelf: 'stretch',
                                justifyContent: defaultLegendJustifyContent,
                            }}
                        >
                            {legendData.map((item, index) => (
                                <Box
                                    key={`legend-right-${item.name}`}
                                    className={cx(pieChartClasses.legendItem, generatedClasses.legendItem)}
                                    style={{ display: 'flex', alignItems: 'center', gap: '8px', minHeight: '24px' }}
                                >
                                    <Box
                                        className={cx(pieChartClasses.legendIcon, generatedClasses.legendIcon)}
                                        style={{
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            backgroundColor: item.fill,
                                            flexShrink: 0,
                                        }}
                                    />
                                    <span
                                        className={cx(pieChartClasses.legendLabel, generatedClasses.legendLabel)}
                                        style={{
                                            color: legendTextColor,
                                            fontSize,
                                            fontStyle: 'normal',
                                            fontWeight: 400,
                                            lineHeight: 'normal',
                                            fontFeatureSettings: "'liga' off, 'clig' off",
                                            maxWidth: '160px',
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        {getLegendLabel(item, index)}
                                    </span>
                                </Box>
                            ))}
                        </Box>
                    )}
                </Box>
            )}
        </Box>
    );
};
