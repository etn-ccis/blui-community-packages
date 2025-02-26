import React, { useState } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import Checkbox from '@mui/material/Checkbox';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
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
import _ from 'lodash';

//----------------------------------------------------------------------------------------------------
//                                        Custom functions
//----------------------------------------------------------------------------------------------------

// function for label of reference line both text and chip style
// Please be aware if you label text is long you may need to alter the css to accomodate the longer text.
function CustomRefLabel({ refLineStyle, pos, viewBox, yRefLabelText, xRefLabelText, width, isOutside }) {
    const positionRef = () => {
        if (isOutside) {
            return viewBox.width + 60;
        }
        return viewBox.width - 10;
    };

    return refLineStyle === 'text' ? (
        <g>
            <text
                x={width}
                y={pos === 'y' ? viewBox.y : viewBox.y}
                fill="#ffffff"
                dy={pos === 'y' ? 3 : 20}
                dx={pos === 'y' ? -65 : -25}
                style={{
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: '600',
                    fontSize: '12px',
                    lineHeight: '16px',
                    textAlign: 'center',
                    borderColor: 'white',
                    borderWidth: 5,
                    fill: '#424e54',
                    backgroundColor: 'white',
                    textShadow: '1px 0 0 #fff, 0 -1px 0 #fff, 0 1px 0 #fff, -1px 0 0 #fff',
                }}
            >
                {pos === 'y' ? yRefLabelText : xRefLabelText}
            </text>
        </g>
    ) : (
        <g>
            <rect
                x={pos === 'y' ? positionRef() : viewBox.x - 35}
                y={pos === 'y' ? viewBox.y - 15 : viewBox.y}
                width={70}
                height="30px"
                rx="15px"
                fill="#424e54"
            />
            <text
                x={pos === 'y' ? positionRef() : viewBox.x}
                y={pos === 'y' ? viewBox.y : viewBox.y}
                fill="#111"
                dy={pos === 'y' ? 4 : 20}
                dx={pos === 'y' ? 11 : -23}
                style={{
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: '600',
                    fontSize: '12px',
                    lineHeight: '16px',
                    textAlign: 'center',
                    fill: '#ffffff',
                }}
            >
                {pos === 'y' ? yRefLabelText : xRefLabelText}
            </text>
        </g>
    );
}

// handleLegendClick, handleLegendChange, CheckboxLegend all work togther.  The click and change
// functions are accessing within the CheckboxLegend funtion. These functions create the clickable legend
const handleLegendClick = (dataKey, disable, setDisable) => {
    if (_.includes(disable, dataKey)) {
        setDisable([...disable.filter((obj) => obj !== dataKey)]);
    } else {
        setDisable([...disable, dataKey]);
    }
};

const handleLegendChange = (index, checked, setChecked) => {
    const newStateCheck = [...checked];
    newStateCheck[index] = !checked[index];
    setChecked(newStateCheck);
};

function CheckboxLegend({ payload, disable, setDisable }) {
    const [checked, setChecked] = useState([true, true, true, true]);
    return (
        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingBottom: '30px' }}>
            {payload.map((entry, index) => {
                const { dataKey, color } = entry;
                return (
                    <Box
                        key={dataKey}
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            lineHeight: '20px',
                            height: '20px',
                            paddingRight: '30px',
                        }}
                    >
                        <Checkbox
                            checked={checked[index]}
                            name={dataKey}
                            sx={{
                                color,
                                '&.Mui-checked': {
                                    color: { color },
                                },
                                '&:hover': {
                                    backgroundColor: 'transparent',
                                },
                            }}
                            onClick={() => {
                                handleLegendClick(dataKey, disable, setDisable);
                                handleLegendChange(index, checked, setChecked);
                            }}
                        />
                        <Typography sx={{ fontWeight: 400, fontSize: '14px' }}>{dataKey}</Typography>
                    </Box>
                );
            })}
        </Box>
    );
}

// Create custom y axis tick.  Uses the BLUI channel value style
function XChannelValueLabel({ x, y, payload, channelFont }) {
    return (
        <foreignObject x={x - 12} y={y} width="100px" height="417px">
            <ChannelValue
                value={payload.value}
                fontSize={channelFont}
                unitSpace="hide"
                justify-content="flex-start"
                flex-wrap="wrap"
            />
        </foreignObject>
    );
}

// Create custom y axis tick with units.  Uses the BLUI channel value style
function YChannelValueLabel({ y, payload, yAxisUnit, channelFont }) {
    const ypos = y - 10;
    return (
        <foreignObject x="0" y={ypos} width="60px" height="417px">
            <ChannelValue
                value={payload.value}
                units={yAxisUnit}
                fontSize={channelFont}
                unitSpace="hide"
                justify-content="flex-start"
                flex-wrap="wrap"
            />
        </foreignObject>
    );
}

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
// The heading is the x-axis value.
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
                    color: '#424e54',
                }}
            >
                {payload[0].payload[xAxisKey]}
                {payload.map((line, index) => (
                    <Box key={line.color} sx={{ display: 'flex', flexDirection: 'row', padding: '5px 0px' }}>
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

//----------------------------------------------------------------------------------------------------
//                                        Chart Code
//----------------------------------------------------------------------------------------------------

export default function BarchartFullConfig({
    bars,
    xAxisKey,
    data,
    yAxisUnit,
    tooltip,
    legend,
    size,
    xRefLineValue,
    yRefLineValue,
    yRefLabelText,
    xRefLabelText,
    yRefLineStyle,
}) {
    const channelFont = size === 'large' ? 16 : 12;
    const radiusArray = size === 'small' ? [4, 4, 0, 0] : [5, 5, 0, 0];
    const [disable, setDisable] = useState([]);

    const tooltipon = tooltip && (
        <Tooltip
            wrapperStyle={{ outline: 'none' }}
            cursor={{ fill: 'white', strokeWidth: 2, fillOpacity: '0.25' }}
            content={<MultiPointTooltipWithHeading xAxisKey={xAxisKey} yAxisUnit={yAxisUnit} />}
        />
    );
    const tickInterval = Number(size === 'large' ? 0 : size === 'medium' ? 1 : 2);

    const legendOn = legend && (
        <Legend
            className="legentlabel"
            layout="horizontal"
            verticalAlign="top"
            disable={disable}
            setDisable={setDisable}
            payload={bars.map((bar) => ({
                dataKey: bar.dataKey,
                color: bar.stroke,
            }))}
            content={CheckboxLegend} // This function can be found in "functions.jsx"
        />
    );

    const [focusBar, setFocusBar] = useState(null);
    const [mouseLeave, setMouseLeave] = useState(true);
    const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;

    return (
        <Box data-testid="bar">
            <Box 
                className={`${size}Axis`}
                sx={{ maxWidth: size === 'large' ? 960 : size === 'medium' ? 420 : 320 }}
            >
                <ResponsiveContainer height={maxHeight}>
                    <BarChart
                        barCategoryGap="20%"
                        barGap={0}
                        height={size === 'large' ? 600 : size === 'medium' ? 355 : 255}
                        data={data}
                        stackOffset="sign"
                        margin={{
                            right: 70,
                        }}
                        onMouseMove={(state) => {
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
                        <XAxis
                            stroke="black"
                            interval={tickInterval}
                            dataKey={xAxisKey}
                            tickLine={false}
                            tick={<XChannelValueLabel channelFont={channelFont} />}
                        />
                        <YAxis
                            stroke="black"
                            tickLine={false}
                            tick={<YChannelValueLabel yAxisUnit={yAxisUnit} channelFont={channelFont} />}
                        />
                        {tooltipon}
                        {legendOn}
                        {bars
                            .filter((bar) => !_.includes(disable, bar.dataKey))
                            .map((bar) => (
                                <Bar
                                    type="monotone"
                                    dataKey={bar.dataKey}
                                    stackId={bar.stackId}
                                    fill={bar.stroke}
                                    key={bar.dataKey}
                                    radius={radiusArray}
                                >
                                    {data.map((entry, index) => (
                                        <Cell
                                            opacity={focusBar !== index || mouseLeave ? '100%' : '70%'}
                                            key={`${entry[xAxisKey]}${bar.dataKey}`}
                                        />
                                    ))}
                                </Bar>
                            ))}
                        <ReferenceLine
                            x={String(xRefLineValue).length === 0 ? 'Fri' : xRefLineValue}
                            stroke="#424E54"
                            label={<CustomRefLabel xRefLabelText={xRefLabelText} />}
                        />
                        <ReferenceLine
                            y={yRefLineValue}
                            stroke="#424E54"
                            label={
                                <CustomRefLabel
                                    pos="y"
                                    isOutside
                                    refLineStyle={yRefLineStyle}
                                    size={size}
                                    yRefLabelText={yRefLabelText}
                                    width="100%"
                                />
                            }
                        />
                    </BarChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
}

BarchartFullConfig.propTypes = {
    data: PropTypes.array.isRequired,
    bars: PropTypes.array.isRequired,
    xAxisKey: PropTypes.string.isRequired,
    yAxisUnit: PropTypes.string.isRequired,
    tooltip: PropTypes.bool.isRequired,
    legend: PropTypes.bool.isRequired,
    size: PropTypes.oneOf(['small', 'medium', 'large']).isRequired,
    yRefLabelText: PropTypes.string.isRequired,
    xRefLabelText: PropTypes.string.isRequired,
    yRefLineStyle: PropTypes.oneOf(['text', 'chip']),
};

BarchartFullConfig.defaultProps = {
    yRefLineStyle: 'text',
    size: 'medium',
};
