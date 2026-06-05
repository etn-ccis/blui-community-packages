import React, { useState, useCallback } from 'react';
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { PieChart as RechartsPieChart, Pie, Tooltip, Cell, ResponsiveContainer, Sector } from 'recharts';
import { PieChartProps, SinglePointTooltipNoHeadingProps } from './types';
import { dataVisLightColors, dataVisDarkColors } from '../../tokens/colors';

const SinglePointTooltipNoHeading = ({ active, payload }: SinglePointTooltipNoHeadingProps): JSX.Element | null => {
    const theme = useTheme();
    const isDarkMode = theme.palette.mode === 'dark';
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
                        <span style={{ ...tooltipLabelStyle, fontWeight: 600 }}>{item.value}</span>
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
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, color } = shapeProps;
    const theme = useTheme();

    return (
        <Sector
            cx={cx}
            cy={cy}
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
    const { data, size = 'large', legend = 'right', donut = false, showLegendValues = 'off', tooltip = true } = props;
    const isHorizontalValues = showLegendValues === 'horizontal';
    const isVerticalValues = showLegendValues === 'vertical';
    const fontSize = '16px';
    const theme = useTheme();
    const isDarkMode = theme.palette.mode === 'dark';
    const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;
    const legendTextColor = theme.palette.text.primary;

    // Resolve each item's color upfront so it flows through to tooltip payload
    const enrichedData = data.map((item, index) => ({
        ...item,
        fill: item.color ?? colorPalette[index % colorPalette.length],
    }));

    const sizeConfig = {
        large: { pieDiameter: 260, containerW: '492px', containerH: '320px', padding: '24px 40px', gap: '40px' },
        medium: { pieDiameter: 200, containerW: '392px', containerH: '260px', padding: '20px 32px', gap: '32px' },
        small: { pieDiameter: 160, containerW: '320px', containerH: '208px', padding: '16px 24px', gap: '24px' },
    };
    const { pieDiameter, containerW, containerH, padding, gap } = sizeConfig[size];
    const pieRadius = pieDiameter / 2;
    const showLegend = legend !== 'off';
    const total = enrichedData.reduce((sum, item) => sum + item.value, 0);

    const renderChannelValue = (value: string, unit?: string): JSX.Element => (
        <Box style={{ display: 'flex', alignItems: 'center' }}>
            <span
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
                width: isHorizontalValues ? '653px' : containerW,
                maxWidth: '100%',
                height: isVerticalValues ? '374px' : containerH,
                minHeight: isVerticalValues ? '374px' : containerH,
                padding: isHorizontalValues || isVerticalValues ? '24px 40px' : padding,
                justifyContent: 'center',
                alignItems: 'center',
                gap: isHorizontalValues || isVerticalValues ? '40px' : gap,
                boxSizing: 'border-box',
            }}
            className="pieChartContainer"
        >
            {showLegend && legend === 'left' && (
                <Box
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '24px',
                        alignSelf: 'stretch',
                        justifyContent: 'center',
                    }}
                >
                    {isVerticalValues ? (
                        /* Vertical: each item stacks name above value */
                        <Box
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                flexWrap: 'wrap',
                                gap: '24px',
                                alignItems: 'flex-start',
                                alignContent: 'flex-start',
                                alignSelf: 'stretch',
                            }}
                        >
                            {enrichedData.map((item) => (
                                <Box
                                    key={`legend-left-${item.name}`}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '2px',
                                        alignItems: 'flex-start',
                                    }}
                                >
                                    <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Box
                                            style={{
                                                width: '12px',
                                                height: '12px',
                                                borderRadius: '50%',
                                                backgroundColor: item.fill,
                                                flexShrink: 0,
                                            }}
                                        />
                                        <span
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
                                            {item.name}
                                        </span>
                                    </Box>
                                    <Box style={{ paddingLeft: '20px' }}>
                                        {renderChannelValue(item.value.toLocaleString(), item.unit)}
                                    </Box>
                                    <Box style={{ paddingLeft: '20px' }}>
                                        {renderChannelValue(String(Math.round((item.value / total) * 100)), '%')}
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    ) : isHorizontalValues ? (
                        <>
                            {/* Names column: dot + label, 112px wide, 32px row gap */}
                            <Box
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '32px',
                                    alignItems: 'flex-start',
                                    width: '112px',
                                    flexShrink: 0,
                                }}
                            >
                                {enrichedData.map((item) => (
                                    <Box
                                        key={`legend-left-name-${item.name}`}
                                        style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '24px' }}
                                    >
                                        <Box
                                            style={{
                                                width: '12px',
                                                height: '12px',
                                                borderRadius: '50%',
                                                backgroundColor: item.fill,
                                                flexShrink: 0,
                                            }}
                                        />
                                        <span
                                            style={{
                                                color: legendTextColor,
                                                fontSize,
                                                fontStyle: 'normal',
                                                fontWeight: 400,
                                                lineHeight: 'normal',
                                                fontFeatureSettings: "'liga' off, 'clig' off",
                                                whiteSpace: 'nowrap',
                                            }}
                                        >
                                            {item.name}
                                        </span>
                                    </Box>
                                ))}
                            </Box>
                            {/* Values column: 32px row gap */}
                            <Box
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '32px',
                                    alignItems: 'flex-start',
                                    flexShrink: 0,
                                }}
                            >
                                {enrichedData.map((item) => (
                                    <Box
                                        key={`legend-left-value-${item.name}`}
                                        style={{ display: 'flex', alignItems: 'center', height: '24px' }}
                                    >
                                        {renderChannelValue(item.value.toLocaleString(), item.unit)}
                                    </Box>
                                ))}
                            </Box>
                            {/* Percentages column: 32px row gap */}
                            <Box
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '32px',
                                    alignItems: 'flex-start',
                                    flexShrink: 0,
                                }}
                            >
                                {enrichedData.map((item) => (
                                    <Box
                                        key={`legend-left-pct-${item.name}`}
                                        style={{ display: 'flex', alignItems: 'center', height: '24px' }}
                                    >
                                        {renderChannelValue(String(Math.round((item.value / total) * 100)), '%')}
                                    </Box>
                                ))}
                            </Box>
                        </>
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
                            }}
                        >
                            {enrichedData.map((item) => (
                                <Box
                                    key={`legend-left-${item.name}`}
                                    style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '24px' }}
                                >
                                    <Box
                                        style={{
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            backgroundColor: item.fill,
                                            flexShrink: 0,
                                        }}
                                    />
                                    <span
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
                                        {item.name}
                                    </span>
                                </Box>
                            ))}
                        </Box>
                    )}
                </Box>
            )}
            <Box
                style={{
                    width: `${pieDiameter}px`,
                    height: `${pieDiameter}px`,
                    maxWidth: `${pieDiameter}px`,
                    maxHeight: `${pieDiameter}px`,
                    flexShrink: 0,
                }}
            >
                <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                        <Pie
                            activeIndex={activeIndex ?? undefined}
                            data={enrichedData}
                            startAngle={90}
                            endAngle={-270}
                            activeShape={HighlightPieChartSegment}
                            onMouseOver={onMouseOver}
                            onMouseLeave={onMouseLeave}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            innerRadius={donut ? pieRadius * 0.7 : 0}
                            outerRadius={pieRadius}
                            style={{ cursor: 'pointer' }}
                        >
                            {enrichedData.map((sector, index) => (
                                <Cell
                                    key={sector.fill ?? index}
                                    fill={sector.fill}
                                    stroke={theme.palette.background.paper}
                                    strokeWidth={2}
                                />
                            ))}
                        </Pie>
                        {tooltip && (
                            <Tooltip
                                content={(tooltipProps) => <SinglePointTooltipNoHeading {...tooltipProps} />}
                                wrapperStyle={{ outline: 'none' }}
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
                            `}
                        </style>
                    </RechartsPieChart>
                </ResponsiveContainer>
            </Box>
            {showLegend && legend === 'right' && (
                <Box
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '24px',
                        alignSelf: 'stretch',
                        justifyContent: 'center',
                    }}
                >
                    {isVerticalValues ? (
                        /* Vertical: each item stacks name above value */
                        <Box
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                flexWrap: 'wrap',
                                gap: '24px',
                                alignItems: 'flex-start',
                                alignContent: 'flex-start',
                                alignSelf: 'stretch',
                            }}
                        >
                            {enrichedData.map((item) => (
                                <Box
                                    key={`legend-right-${item.name}`}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '2px',
                                        alignItems: 'flex-start',
                                    }}
                                >
                                    <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Box
                                            style={{
                                                width: '12px',
                                                height: '12px',
                                                borderRadius: '50%',
                                                backgroundColor: item.fill,
                                                flexShrink: 0,
                                            }}
                                        />
                                        <span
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
                                            {item.name}
                                        </span>
                                    </Box>
                                    <Box style={{ paddingLeft: '20px' }}>
                                        {renderChannelValue(item.value.toLocaleString(), item.unit)}
                                    </Box>
                                    <Box style={{ paddingLeft: '20px' }}>
                                        {renderChannelValue(String(Math.round((item.value / total) * 100)), '%')}
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    ) : isHorizontalValues ? (
                        <>
                            {/* Names column: dot + label, 112px wide, 32px row gap */}
                            <Box
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '32px',
                                    alignItems: 'flex-start',
                                    width: '112px',
                                    flexShrink: 0,
                                }}
                            >
                                {enrichedData.map((item) => (
                                    <Box
                                        key={`legend-right-name-${item.name}`}
                                        style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '24px' }}
                                    >
                                        <Box
                                            style={{
                                                width: '12px',
                                                height: '12px',
                                                borderRadius: '50%',
                                                backgroundColor: item.fill,
                                                flexShrink: 0,
                                            }}
                                        />
                                        <span
                                            style={{
                                                color: legendTextColor,
                                                fontSize,
                                                fontStyle: 'normal',
                                                fontWeight: 400,
                                                lineHeight: 'normal',
                                                fontFeatureSettings: "'liga' off, 'clig' off",
                                                whiteSpace: 'nowrap',
                                            }}
                                        >
                                            {item.name}
                                        </span>
                                    </Box>
                                ))}
                            </Box>
                            {/* Values column: 32px row gap */}
                            <Box
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '32px',
                                    alignItems: 'flex-start',
                                    flexShrink: 0,
                                }}
                            >
                                {enrichedData.map((item) => (
                                    <Box
                                        key={`legend-right-value-${item.name}`}
                                        style={{ display: 'flex', alignItems: 'center', height: '24px' }}
                                    >
                                        {renderChannelValue(item.value.toLocaleString(), item.unit)}
                                    </Box>
                                ))}
                            </Box>
                            {/* Percentages column: 32px row gap */}
                            <Box
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '32px',
                                    alignItems: 'flex-start',
                                    flexShrink: 0,
                                }}
                            >
                                {enrichedData.map((item) => (
                                    <Box
                                        key={`legend-right-pct-${item.name}`}
                                        style={{ display: 'flex', alignItems: 'center', height: '24px' }}
                                    >
                                        {renderChannelValue(String(Math.round((item.value / total) * 100)), '%')}
                                    </Box>
                                ))}
                            </Box>
                        </>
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
                            }}
                        >
                            {enrichedData.map((item) => (
                                <Box
                                    key={`legend-right-${item.name}`}
                                    style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '24px' }}
                                >
                                    <Box
                                        style={{
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            backgroundColor: item.fill,
                                            flexShrink: 0,
                                        }}
                                    />
                                    <span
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
                                        {item.name}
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
