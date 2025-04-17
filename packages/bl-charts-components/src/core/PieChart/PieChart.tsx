import React, { useState, useCallback } from 'react';
import { Box } from '@mui/material';
import { PieChart as RechartsPieChart, Pie, Tooltip, Cell, Legend, ResponsiveContainer, Sector } from 'recharts';
import { PieChartProps, HighlightPieChartSegmentProps, SinglePointTooltipNoHeadingProps } from './types';

const SinglePointTooltipNoHeading = ({ active, payload }: SinglePointTooltipNoHeadingProps): JSX.Element | null => {
    if (active && payload && payload.length) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    padding: '16px',
                    gap: '8px',
                    background: '#ffffff',
                    boxShadow:
                        '0px 2px 1px -1px rgba(0, 0, 0, 0.2), 0px 1px 1px rgba(0, 0, 0, 0.14), 0px 1px 3px rgba(0, 0, 0, 0.12)',
                    borderRadius: '4px',
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '20px',
                    color: '#424e54',
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        width: '20px',
                        height: '20px',
                        backgroundColor: payload[0].payload.fill,
                        borderRadius: '50%',
                    }}
                />
                {payload[0].name}
                <Box sx={{ paddingLeft: '100px', position: 'relative' }}>{payload[0].value}</Box>
            </Box>
        );
    }
    return null;
};

const HighlightPieChartSegment = (props: any): JSX.Element => {
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
    return (
        <Sector
            cx={cx}
            cy={cy}
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            startAngle={startAngle}
            endAngle={endAngle}
            fill={`${fill}D8`}
        />
    );
};

export const PieChart: React.FC<PieChartProps> = (props) => {
    const { data, size = 'large', legend = 'left', donut = false } = props;
    const maxHeight = size === 'large' ? 600 : size === 'medium' ? 320 : 255;
    const fontSize = size === 'large' ? '16px' : size === 'medium' ? '14px' : '12px';
    const marginRight = legend === 'left' ? '50px' : '0px';
    const marginLeft = legend === 'right' ? '50px' : '0px';

    const renderLegendText = (value: string): JSX.Element => (
        <span
            style={{
                color: '#424E54',
                position: 'relative',
                top: '2px',
                left: '8px',
                fontSize,
                marginRight,
            }}
        >
            {value}
        </span>
    );
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const onMouseOver = useCallback((_: any, index: number) => {
        setActiveIndex(index);
    }, []);
    const onMouseLeave = useCallback(() => {
        setActiveIndex(null);
    }, []);

    return (
        <Box style={{ fontFamily: 'Open Sans' }}>
            <Box className={`${size}Axis`} style={{ maxHeight }}>
                <ResponsiveContainer height={maxHeight}>
                    <RechartsPieChart>
                        <Pie
                            activeIndex={activeIndex ?? undefined}
                            data={data}
                            startAngle={-270}
                            activeShape={HighlightPieChartSegment}
                            onMouseOver={onMouseOver}
                            onMouseLeave={onMouseLeave}
                            dataKey="value"
                            innerRadius={donut ? '70%' : '0%'}
                            outerRadius="100%"
                        >
                            {data.map((sector) => (
                                <Cell key={sector.color} fill={sector.color} stroke={sector.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            content={(tooltipProps) => <SinglePointTooltipNoHeading {...tooltipProps} />}
                            wrapperStyle={{ outline: 'none' }}
                        />
                        {legend !== 'off' && (
                            <Legend
                                formatter={renderLegendText}
                                align={legend}
                                verticalAlign="middle"
                                layout="vertical"
                                iconSize={parseInt(fontSize, 10)}
                                payload={data.map((item) => ({
                                    id: item.name,
                                    value: item.name,
                                    color: item.color,
                                }))}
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
                                .recharts-legend-item {
                                    margin: 20px 0px;
                                    margin-left: ${marginLeft};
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
        </Box>
    );
};
