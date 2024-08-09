import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { ChannelValue } from '@brightlayer-ui/react-components';
import {
    BarChart,
    Bar,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    CartesianAxis,
    ReferenceLine,
    ResponsiveContainer,
} from 'recharts';
import { Box, Typography } from '@mui/material';
import * as colors from '@brightlayer-ui/colors';

// Custom functions

const FindBarsToRound = (data, bars) => {
    const roundPosBars = Array(data.length).fill(0);
    const roundNegBars = Array(data.length).fill(0);
    if (data) {
        data.forEach((barData, i) => {
            roundPosBars[i] = {};
            roundNegBars[i] = {};
            bars.forEach(barDetails => {
                if (Object.prototype.hasOwnProperty.call(barData, barDetails.dataKey)) {
                    if (barData[barDetails.dataKey] > 0) {
                        roundPosBars[i][barDetails.stackId] = barDetails.dataKey;
                    } else if (barData[barDetails.dataKey] < 0) {
                        roundNegBars[i][barDetails.stackId] = barDetails.dataKey;
                    }
                }
            });
        });
    }
    return [roundPosBars, roundNegBars];
};

function CustomLegend({ payload }) {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
            }}
        >
            {payload.map(item => (
                <Box
                    key={Math.random() * 1000}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        padding: '0 16px',
                        fontFamily: 'Open Sans',
                        fontStyle: 'normal',
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: '18px',
                        color: '#424E54',
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            width: '18px',
                            height: '18px',
                            backgroundColor: item.color,
                            borderRadius: '10%',
                            marginRight: '8px',
                        }}
                    />
                    {item.value}
                </Box>
            ))}
        </Box>
    );
}

function MultiPointTooltipWithHeading({ active, payload, xAxisKey, yAxisUnit }) {
    if (active && payload?.length > 0) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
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
                    color: '#424E54',
                }}
            >
                {payload[0].payload[xAxisKey]}
                {payload.map((line, index) => (
                    <Box
                        key={line.color}
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            padding: '5px 0px',
                        }}
                    >
                        <Box
                            sx={{
                                display: 'flex',
                                width: '14px',
                                height: '14px',
                                backgroundColor: line.color,
                                borderRadius: '50%',
                            }}
                        />
                        <Box sx={{ left: '10px', bottom: '3px', position: 'relative' }}>{payload[index]?.name}</Box>
                        <Box
                            sx={{
                                paddingLeft: '50px',
                                bottom: '3px',
                                position: 'relative',
                                float: 'right',
                                marginLeft: 'auto',
                                marginRight: 0,
                            }}
                        >
                            <ChannelValue
                                key={line.dataKey}
                                value={payload[0].payload[line.dataKey]}
                                units={yAxisUnit}
                                unitSpace="show"
                                color="#424E54"
                            />
                        </Box>
                        <br />
                    </Box>
                ))}
            </Box>
        );
    }
    return null;
}

// Chart Code

export default function Barchart({ bars, xAxisKey, yAxisUnit, data, tooltip, legend, size, negative }) {
    const radiusArray = size === 'small' ? [4, 4, 0, 0] : [5, 5, 0, 0];
    const tooltipon = tooltip ? (
        <Tooltip
            wrapperStyle={{ outline: 'none' }}
            cursor={{ fill: 'white', strokeWidth: 2, fillOpacity: '0.25' }}
            content={<MultiPointTooltipWithHeading xAxisKey={xAxisKey} yAxisUnit={yAxisUnit} lines={bars} />}
        />
    ) : (
        <Box />
    );

    const tickInterval = Number(size === 'large' ? 0 : size === 'medium' ? 1 : 2);

    const legendOn = legend ? (
        <Legend verticalAlign="top" height={48} align="left" content={<CustomLegend />} />
    ) : (
        <Box />
    );

    const [focusBar, setFocusBar] = useState(null);
    const [mouseLeave, setMouseLeave] = useState(true);
    const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;

    const [roundPosBars, roundNegBars] = FindBarsToRound(data, bars);

    return (
        <Box data-testid="bar">
            <Box
                sx={{
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 600,
                    fontSize: size === 'small' ? '12px' : size === 'medium' ? '12px' : '16px',
                    lineHeight: size === 'small' ? '16px' : size === 'medium' ? '16px' : '22px',
                    color: '#424E54',
                    maxWidth: '50%',
                }}
            >
                <ResponsiveContainer height={maxHeight} width="100%">
                    <BarChart
                        barCategoryGap="20%"
                        barGap={0}
                        width="100%"
                        height={size === 'large' ? 600 : size === 'medium' ? 355 : 255}
                        data={data}
                        stackOffset="sign"
                        onMouseMove={state => {
                            if (state?.isTooltipActive) {
                                setFocusBar(state.activeTooltipIndex);
                                setMouseLeave(false);
                            } else {
                                setFocusBar(null);
                                setMouseLeave(true);
                            }
                        }}
                    >
                        <CartesianAxis tickMargin="4" />
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        {negative && <ReferenceLine y={0} stroke="black" />}
                        {negative ? (
                            <XAxis
                                dataKey={xAxisKey}
                                interval={tickInterval}
                                tick={{ fill: '#424E54' }}
                                strokeDasharray="3 3"
                                tickLine={false}
                                stroke="light gray"
                            />
                        ) : (
                            <XAxis stroke="black" interval={tickInterval} dataKey={xAxisKey} tickLine={false} />
                        )}
                        <YAxis stroke="black" tickLine={false} />
                        {tooltipon}
                        {legendOn}
                        {bars.map(bar => (
                            <Bar type="monotone" dataKey={bar.dataKey} stackId={bar.stackId} fill={bar.stroke} key={bar.dataKey}>
                                {data.map((entry, index) => (
                                    <Cell
                                        opacity={focusBar !== index || mouseLeave ? '100%' : '70%'}
                                        key={`${entry[xAxisKey]}${bar.dataKey}`}
                                        radius={
                                            roundPosBars[index][bar.stackId] === bar.dataKey
                                                ? radiusArray
                                                : roundNegBars[index][bar.stackId] === bar.dataKey
                                                    ? radiusArray
                                                    : [0, 0, 0, 0]
                                        }
                                    />
                                ))}
                            </Bar>
                        ))}
                    </BarChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
}

Barchart.propTypes = {
    data: PropTypes.array.isRequired,
    bars: PropTypes.array.isRequired,
    xAxisKey: PropTypes.string.isRequired,
    tooltip: PropTypes.bool,
    legend: PropTypes.bool,
    size: PropTypes.oneOf(['small', 'medium', 'large']),
};

Barchart.defaultProps = {
    tooltip: true,
    legend: true,
    size: 'medium',
};


