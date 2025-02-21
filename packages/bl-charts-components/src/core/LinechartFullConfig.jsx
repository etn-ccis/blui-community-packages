import React, { useRef, useState } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import Checkbox from '@mui/material/Checkbox';
import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ReferenceLine,
    ReferenceArea,
    ResponsiveContainer,
} from 'recharts';
import _ from 'lodash';

//----------------------------------------------------------------------------------------------------
//                                        Custom functions
//----------------------------------------------------------------------------------------------------

// function to return the highest and lowest value for the YAxis
const FindMinAndMaxYAxisValues = (array, lines) => {
    const allValues = [];
    const linesDataKeyArray = lines.map((item) => item.dataKey);

    array.forEach((item) => {
        linesDataKeyArray.forEach((key) => {
            if (key in item) {
                allValues.push(item[key]);
            }
        });
    });

    return {
        min: Math.min.apply(null, allValues),
        max: Math.max.apply(null, allValues),
    };
};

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

// UnderLayValues generates dummy values for the underlay. This is used to cut down on the complexity
const UnderLayValues = (data) => {
    const dataValues = [];
    const maxTick = Math.floor(data.length / 2);
    let verTickOne;
    let verTickTwo;

    for (let i = 0; i < data.length; i += 1) {
        const currentObject = data[i];
        verTickOne = data[maxTick - 2];
        verTickTwo = data[maxTick + 2];
        Object.keys(currentObject).forEach((key) => {
            if (Object.prototype.hasOwnProperty.call(currentObject, key)) {
                if (typeof currentObject[key] === 'number') {
                    dataValues.push(parseInt(currentObject[key], 10));
                }
            }
        });
    }

    const MaxValue = Math.max(...dataValues);
    return [0.75 * MaxValue, 0.93 * MaxValue, verTickOne.name, verTickTwo.name];
};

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
                        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingRight: '30px' }}
                    >
                        <Checkbox
                            checked={checked[index]}
                            name={dataKey}
                            sx={{
                                color,
                                '&.Mui-checked': {
                                    color,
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
                        <Typography sx={{ left: '10px', bottom: '3px', position: 'relative' }}>
                            {payload[index]?.name}
                        </Typography>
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

export default function LinechartFullConfig({
    lines,
    xAxisKey,
    data,
    yAxisUnit,
    tooltip,
    dots,
    legend,
    size,
    xRefLineValue,
    yRefLineValue,
    yRefLineStyle,
    xRefLabelText,
    yRefLabelText,
    underlays,
    refLine,
}) {
    const channelFont = size === 'large' ? 16 : 12;
    const [ThresholdOne, ThresholdTwo, StartOfRange, EndOfRange] = UnderLayValues(data);
    const tooltipon = tooltip ? (
        <Tooltip
            wrapperStyle={{ outline: 'none' }}
            content={<MultiPointTooltipWithHeading xAxisKey={xAxisKey} yAxisUnit={yAxisUnit} />}
            cursor={{
                stroke: '#727E84',
                strokeWidth: 1,
                strokeDasharray: '6 6',
            }}
        />
    ) : (
        <div />
    );

    const tickInterval = Number(size === 'large' ? 0 : size === 'medium' ? 1 : 2);
    const lineStroke = Number(size === 'large' ? 3 : size === 'medium' ? 2 : 1);
    const [disable, setDisable] = useState([]);
    const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;
    const legendOn = legend && (
        <Legend
            className="legentlabel"
            layout="horizontal"
            verticalAlign="top"
            disable={disable}
            setDisable={setDisable}
            payload={lines.map((line) => ({
                dataKey: line.dataKey,
                color: line.stroke,
            }))}
            content={CheckboxLegend} // This function can be found in "functions.jsx"
        />
    );

    const wrapperRef = useRef();
    const lowestYAxisValue = FindMinAndMaxYAxisValues(data, lines).min;
    const highestYAxisValue = FindMinAndMaxYAxisValues(data, lines).max;

    return (
        <Box>
            <Box
                className={`${size}Axis`}
                sx={{
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 600,
                    fontSize: size === 'large' ? '16px' : '12px',
                    lineHeight: size === 'large' ? '22px' : '16px',
                    color: '#424e54',
                    maxWidth: size === 'large' ? '960px' : size === 'medium' ? '420px' : '320px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                }}
                ref={wrapperRef}
            >
                <ResponsiveContainer height={maxHeight}>
                    <LineChart
                        height={size === 'large' ? 600 : size === 'medium' ? 355 : 255}
                        data={data}
                        margin={{
                            right: 10,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis stroke="black" tickLine={false} dataKey={xAxisKey} interval={tickInterval} />
                        <YAxis
                            stroke="black"
                            tickLine={false}
                            tick={<YChannelValueLabel yAxisUnit={yAxisUnit} channelFont={channelFont} />}
                            domain={[lowestYAxisValue, highestYAxisValue]}
                        />
                        {legendOn}

                        {underlays === 'horizontal' ? (
                            <>
                                <ReferenceArea fill="#F9E8E8" fillOpacity="1" y1={ThresholdTwo} />
                                <ReferenceArea fill="#FDF9E6" fillOpacity="1" y1={ThresholdOne} y2={ThresholdTwo} />
                                <ReferenceArea fill="#e7f6e4" fillOpacity="1" y2={ThresholdOne} />
                            </>
                        ) : underlays === 'vertical' ? (
                            <>
                                <ReferenceArea fill="#F1F8FA" fillOpacity="1" x2={StartOfRange} />
                                <ReferenceArea fill="#fffcf2" fillOpacity="1" x1={StartOfRange} x2={EndOfRange} />
                                <ReferenceArea fill="#F1F8FA" fillOpacity="1" x1={EndOfRange} />
                            </>
                        ) : null}
                        {tooltipon}
                        {lines
                            .filter((line) => !_.includes(disable, line.dataKey))
                            .map((line) => (
                                <Line
                                    key={`${line.dataKey}${disable.length}`}
                                    dataKey={line.dataKey}
                                    stroke={line.stroke}
                                    dot={
                                        dots && {
                                            fill: line.stroke,
                                        }
                                    }
                                    strokeWidth={lineStroke}
                                />
                            ))}
                        {refLine && (
                            <ReferenceLine
                                y={yRefLineValue}
                                stroke="#424E54"
                                label={
                                    <CustomRefLabel
                                        pos="y"
                                        size={size}
                                        refLineStyle={yRefLineStyle}
                                        yRefLabelText={yRefLabelText}
                                        width="100%"
                                    />
                                }
                            />
                        )}
                        {refLine && (
                            <ReferenceLine
                                x={String(xRefLineValue).length === 0 ? 'Fri' : xRefLineValue}
                                stroke="black"
                                label={<CustomRefLabel xRefLabelText={xRefLabelText} />}
                            />
                        )}
                        <ReferenceLine y={0} stroke="#424E54" />
                    </LineChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
}

LinechartFullConfig.propTypes = {
    data: PropTypes.array.isRequired,
    lines: PropTypes.array.isRequired,
    xAxisKey: PropTypes.string.isRequired,
    xRefLineValue: PropTypes.string.isRequired,
    yRefLineValue: PropTypes.number.isRequired,
    yRefLabelText: PropTypes.string.isRequired,
    xRefLabelText: PropTypes.string.isRequired,
    yAxisUnit: PropTypes.string,
    tooltip: PropTypes.bool,
    dots: PropTypes.bool,
    legend: PropTypes.bool,
    size: PropTypes.oneOf(['small', 'medium', 'large']),
    refLine: PropTypes.bool,
    yRefLineStyle: PropTypes.oneOf(['text', 'chip']),
    underlays: PropTypes.oneOf(['horizontal', 'vertical']),
};

LinechartFullConfig.defaultProps = {
    yAxisUnit: '',
    tooltip: true,
    dots: true,
    legend: true,
    size: 'medium',
    refLine: true,
    yRefLineStyle: 'text',
    underlays: null,
};
