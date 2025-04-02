import React, { Profiler, useEffect, useRef, useState } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import Checkbox from '@mui/material/Checkbox';
import { Box, Typography } from '@mui/material';
import {
    // LineChart as RechartsLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ReferenceLine,
    ReferenceArea,
    ResponsiveContainer,
    LineChart,
} from 'recharts';
import _ from 'lodash';
import {
    LineChartProps,
    XChannelValueLabelProps,
    YChannelValueLabelProps,
    CustomRefLabelProps,
    CheckboxLegendProps,
    UnderLayValuesProps,
    FindMinAndMaxYAxisValuesProps,
    MultiPointTooltipWithHeadingProps,
    MultiPointTooltipWithHeadingEpochProps,
    FindMinAndMaxXAxisValuesPredictionProps,
    UnderLayValuesForTimeDataPredictionProps,
    CustomLegendProps,
    SinglePointTooltipWithHeadingProps,
} from './types';

//----------------------------------------------------------------------------------------------------
//                                       Common Custom functions
//----------------------------------------------------------------------------------------------------

// handleLegendClick, handleLegendChange, CheckboxLegend all work togther.  The click and change
// functions are accessing within the CheckboxLegend funtion. These functions create the clickable legend
const handleLegendClick = (
    dataKey: string | boolean,
    disable: boolean[],
    setDisable: React.Dispatch<React.SetStateAction<boolean[]>>
): void => {
    if (_.includes(disable, dataKey)) {
        setDisable([...disable.filter((obj) => obj !== dataKey)]);
    } else {
        setDisable([...disable, dataKey]);
    }
};

const handleLegendChange = (
    index: number,
    checked: boolean[],
    setChecked: React.Dispatch<React.SetStateAction<boolean[]>>
): void => {
    const newStateCheck = [...checked];
    newStateCheck[index] = !checked[index];
    setChecked(newStateCheck);
};

const CheckboxLegend = ({ payload, disable, setDisable }: CheckboxLegendProps): JSX.Element => {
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
};

// changes the default legend to a colored square and then the name of the data.
const CustomLegend = ({ payload }: CustomLegendProps): JSX.Element => {
    return payload.map((item) => (
        <Box
            key={Math.random() * 1000}
            sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                padding: '16px',
                gap: '8px',
                fontFamily: 'Open Sans',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '18px',
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    width: '18px',
                    height: '18px',
                    backgroundColor: item.color,
                    borderRadius: '10%',
                }}
            />
            {item.value}
        </Box>
    ));
};

// Create custom y axis tick with units.  Uses the BLUI channel value style
const YChannelValueLabel = ({ y, payload, yAxisUnit, channelFont }: YChannelValueLabelProps): JSX.Element => {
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
                placeholder={undefined}
                onPointerEnterCapture={undefined}
                onPointerLeaveCapture={undefined}
            />
        </foreignObject>
    );
};

const XChannelValueLabel = ({ x, y, payload, channelFont }: XChannelValueLabelProps): JSX.Element => (
    <foreignObject x={x - 12} y={y} width="100px" height="417px">
        <ChannelValue
            value={payload.value}
            fontSize={channelFont}
            unitSpace="hide"
            justify-content="flex-start"
            flex-wrap="wrap"
            placeholder={undefined}
            onPointerEnterCapture={undefined}
            onPointerLeaveCapture={undefined}
        />
    </foreignObject>
);

// function for label of reference line both text and chip style
// Please be aware if you label text is long you may need to alter the css to accomodate the longer text.
const CustomRefLabel = ({
    refLineStyle,
    pos,
    viewBox,
    yRefLabelText,
    xRefLabelText,
    width,
    isOutside,
}: CustomRefLabelProps): JSX.Element => {
    const positionRef = (): number => {
        if (isOutside) {
            return viewBox.width + 60;
        }
        return viewBox.width - 10;
    };

    return refLineStyle === 'text' ? (
        <g>
            <text
                x={pos === 'y' ? positionRef() : viewBox.x}
                y={pos === 'y' ? viewBox.y : viewBox.y}
                fill="#ffffff"
                dy={pos === 'y' ? 3 : 0}
                dx={pos === 'y' ? 0 : -25}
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
};

//----------------------------------------------------------------------------------------------------
//                                        Custom functions for line chart
//----------------------------------------------------------------------------------------------------

// function to return the highest and lowest value for the YAxis
// const FindMinAndMaxYAxisValues = (array, lines ) => {
const FindMinAndMaxYAxisValues = ({ array, lines }: FindMinAndMaxYAxisValuesProps) => {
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

// UnderLayValues generates dummy values for the underlay. This is used to cut down on the complexity
const UnderLayValues = (data: UnderLayValuesProps) => {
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

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
// The heading is the x-axis value.
const MultiPointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
}: MultiPointTooltipWithHeadingProps): JSX.Element => {
    console.log('payload:-----', payload, active, xAxisKey, yAxisUnit);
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
};

//----------------------------------------------------------------------------------------------------
//                                        Custom functions for predictive line chart
//----------------------------------------------------------------------------------------------------

// function to iterate through json array and return max
const getMaxPrediction = (arr: Array<Record<string, any>>, prop: string): Record<string, any> | undefined => {
    let max;
    for (let i = 0; i < arr.length; i += 1) {
        if (max == null || parseInt(arr[i][prop], 10) > parseInt(max[prop], 10)) {
            max = arr[i];
        }
    }
    return max;
};

// function to return the highest and lowest value for the XAxis. This is specific to the predictive data format
// const FindMinAndMaxXAxisValuesPrediction = (data, lines, xAxisKey) => {
const FindMinAndMaxXAxisValuesPrediction = ({ data, lines, xAxisKey }: FindMinAndMaxXAxisValuesPredictionProps) => {
    let min = 0;
    let max = 0;

    if (data) {
        min = data[0][lines[0].dataKey1][0][xAxisKey];
        max = data[0][lines[0].dataKey2][data[0][lines[0].dataKey2].length - 1][xAxisKey];

        data.forEach((lineData, i) => {
            if (min > lineData[lines[i].dataKey1][0][xAxisKey]) {
                min = lineData[lines[i].dataKey1][0][xAxisKey];
            }
            if (max < lineData[lines[i].dataKey2][lineData[lines[0].dataKey2].length - 1][xAxisKey]) {
                max = lineData[lines[i].dataKey2][lineData[lines[0].dataKey2].length - 1][xAxisKey];
            }
        });
    }
    return { min, max };
};

// function to return dummy values for underlay with epoch type x axis
// const UnderLayValuesForTimeDataPrediction = (data, dataKey1, dataKey2, yAxisKey, xAxisKey) => {
const UnderLayValuesForTimeDataPrediction = ({
    data,
    dataKey1,
    dataKey2,
    yAxisKey,
    xAxisKey,
}: UnderLayValuesForTimeDataPredictionProps) => {
    console.error('Invalid or missing data array', data);

    let globalMax = 0;
    let startOfRange;
    let endOfRange;
    for (let i = 0; i < data.length; i += 1) {
        const { [dataKey1]: actual } = data[i];
        const { [dataKey2]: predict } = data[i];
        const maxActual = getMaxPrediction(actual, yAxisKey);
        const maxForecast = getMaxPrediction(predict, yAxisKey);
        globalMax = Math.max(globalMax, maxActual[yAxisKey], maxForecast[yAxisKey]);
        startOfRange = actual[Math.floor(actual.length / 3)][xAxisKey];
        endOfRange = predict[Math.floor(predict.length * 0.66)][xAxisKey];
    }
    return [0.75 * globalMax, 0.96 * globalMax, startOfRange, endOfRange];
};

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
// The heading is the x-axis value converted from epoch format.
const MultiPointTooltipWithHeadingEpoch = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
}: MultiPointTooltipWithHeadingEpochProps): JSX.Element => {
    if (active && payload?.length > 0) {
        const time = () =>
            `${new Date(payload[0].payload[xAxisKey] * 1000).toLocaleString('en-GB', {
                hour: '2-digit',
                minute: '2-digit',
            })}`;
        const t = time();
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
                {t}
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
                                value={payload[0].payload[line.dataKey].toFixed(2)}
                                units={yAxisUnit}
                                unitSpace="show"
                                color="#424E54"
                                placeholder={undefined}
                                onPointerEnterCapture={undefined}
                                onPointerLeaveCapture={undefined}
                            />
                        </Box>
                        <br />
                    </Box>
                ))}
            </Box>
        );
    }
    return null;
};

const SinglePointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    lines,
}: SinglePointTooltipWithHeadingProps): JSX.Element | null => {
    if (active && payload?.length > 0 && lines?.length > 0) {
        const hoveredLine = lines.find((line) => payload.some((p) => p.dataKey === line.dataKey));
        if (!hoveredLine) return null;
        const hoveredPayload = payload.find((p) => p.dataKey === hoveredLine.dataKey);
        if (!hoveredPayload) return null;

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
                {hoveredPayload.payload[xAxisKey]}
                <Box sx={{ display: 'flex', flexDirection: 'row', padding: '5px 0px' }}>
                    <Box
                        sx={{
                            display: 'flex',
                            width: '14px',
                            height: '14px',
                            backgroundColor: hoveredLine.stroke,
                            borderRadius: '50%',
                        }}
                    />
                    <Typography sx={{ left: '10px', bottom: '3px', position: 'relative' }}>
                        {hoveredLine.dataLabel || hoveredPayload.name}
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
                            key={hoveredLine.dataKey}
                            value={hoveredPayload.value}
                            units={yAxisUnit}
                            unitSpace="show"
                            color="#424E54"
                        />
                    </Box>
                </Box>
            </Box>
        );
    }
    return null;
};

//----------------------------------------------------------------------------------------------------
//                                        Chart Code
//----------------------------------------------------------------------------------------------------

export const LineChartFullConfig: React.FC<LineChartProps> = (props) => {
    const {
        lines,
        xAxisKey,
        data,
        yAxisUnit = '',
        tooltipType,
        dots = false,
        legendType = 'none',
        size = 'medium',
        yAxisKey,
        underlays,
        underlayLine,
        xRefLineValue,
        xRefLabelText,

        yRefLineValue,
        yRefLineStyle = 'text',
        xRefLineStyle = 'text',
        yRefLabelText,

        thresholdOne,
        thresholdTwo,
        startOfRange,
        endOfRange,

        underlayTextOne,
        underlayTextTwo,

        useMinMaxDomain,
    } = props;
    const isPredictiveData = data[0]?.[lines[0].dataKey1]?.[0]?.[xAxisKey] !== undefined;
    console.log('isPredictiveData:', isPredictiveData);

    const hasNegativeDatakey = lines.some((line) => data.some((item) => item[line.dataKey] < 0));

    //Common
    const channelFont = size === 'large' ? 16 : 12;
    const [disable, setDisable] = useState([]);
    const lineStroke = Number(size === 'large' ? 3 : size === 'medium' ? 2 : 1);
    const wrapperRef = useRef();
    const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;

    // const legendOn = legend && (
    //     <Legend
    //         className="legentlabel"
    //         layout="horizontal"
    //         verticalAlign="top"
    //         disable={disable}
    //         setDisable={setDisable}
    //         payload={lines?.map((line) => ({
    //             dataKey: line.dataKey,
    //             color: line.stroke,
    //         }))}
    //         content={isPredictiveData ? CheckboxLegend : CheckboxLegend}
    //     />
    // );

    const legendOn = (() => {
        if (legendType === 'interactive') {
            return (
                <Legend
                    className="legend-label"
                    layout="horizontal"
                    verticalAlign="top"
                    disable={disable}
                    setDisable={setDisable}
                    payload={lines?.map((line) => ({
                        dataKey: line.dataKey,
                        color: line.stroke,
                    }))}
                    content={CheckboxLegend}
                />
            );
        } else if (legendType === 'standard') {
            return (
                <Legend
                    verticalAlign="top"
                    height={48}
                    align="center"
                    layout="horizontal"
                    payload={
                        isPredictiveData
                            ? lines?.map((line) => ({
                                  value: line.dataLabel1,
                                  color: line.stroke,
                              }))
                            : undefined
                    }
                    content={CustomLegend}
                    wrapperStyle={{ display: 'flex', justifyContent: 'left' }}
                />
            );
        }
        return null; // No legend if legendType is 'none'
    })();

    const [activeLine, setActiveLine] = useState([]); // State to track the active line

    const tooltipon = (() => {
        if (tooltipType === 'none') return null;
    
        if (isPredictiveData && tooltipType === 'single') {
            // For predictive data, always use MultiPointTooltipWithHeadingEpoch
            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={
                        <MultiPointTooltipWithHeadingEpoch
                            xAxisKey={xAxisKey}
                            yAxisUnit={yAxisUnit}
                        />
                    }
                    cursor={{
                        stroke: '#727E84',
                        strokeWidth: 1,
                        strokeDasharray: '6 6',
                    }}
                />
            );
        }
    
        // For non-predictive data, use the appropriate tooltip based on tooltipType
        if (tooltipType === 'single') {
            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={
                        <SinglePointTooltipWithHeading
                            xAxisKey={xAxisKey}
                            yAxisUnit={yAxisUnit}
                            lines={activeLine}
                        />
                    }
                    cursor={{
                        stroke: '#727E84',
                        strokeWidth: 1,
                        strokeDasharray: '6 6',
                    }}
                />
            );
        }
    
        if (tooltipType === 'multi') {
            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={
                        <MultiPointTooltipWithHeading
                            xAxisKey={xAxisKey}
                            yAxisUnit={yAxisUnit}
                        />
                    }
                    cursor={{
                        stroke: '#727E84',
                        strokeWidth: 1,
                        strokeDasharray: '6 6',
                    }}
                />
            );
        }
    
        return null;
    })();
    // const lowestValuePredection = FindMinAndMaxXAxisValuesPrediction(data, lines, xAxisKey).min;
    // const highestValuePrediction = FindMinAndMaxXAxisValuesPrediction(data, lines, xAxisKey).max;

    //  const lowestValue = FindMinAndMaxYAxisValues(data, lines).min;
    // const highestValue = FindMinAndMaxYAxisValues(data, lines).max;

    const lowestValue = isPredictiveData
        ? FindMinAndMaxXAxisValuesPrediction({ data, lines, xAxisKey }).min
        : FindMinAndMaxYAxisValues({ array: data, lines }).min;

    const highestValue = isPredictiveData
        ? FindMinAndMaxXAxisValuesPrediction({ data, lines, xAxisKey }).max
        : FindMinAndMaxYAxisValues({ array: data, lines }).max;

    // useEffect(() => {
    //     const lowestValue = FindMinAndMaxYAxisValues(data, lines).min;
    //     const highestValue = FindMinAndMaxYAxisValues(data, lines).max;
    // }, [data, lines]);

    const [calculatedThresholdOne, calculatedThresholdTwo, calculatedStartOfRange, calculatedEndOfRange] =
        isPredictiveData
            ? UnderLayValuesForTimeDataPrediction({
                  data,
                  dataKey1: lines[0]?.dataKey1,
                  dataKey2: lines[0]?.dataKey2,
                  yAxisKey,
                  xAxisKey,
              })
            : UnderLayValues(data);

    // Use props if provided, otherwise use calculated values
    const ThresholdOne = thresholdOne ?? calculatedThresholdOne;
    const ThresholdTwo = thresholdTwo ?? calculatedThresholdTwo;
    const StartOfRange = startOfRange ?? calculatedStartOfRange;
    const EndOfRange = endOfRange ?? calculatedEndOfRange;

    //Logic Pedictive data

    let tickArraySmall = [];
    let tickArrayMedium = [];
    let tickArrayLarge = [];

    if (data?.[0] && lines?.[0]?.dataKey1 && data[0]?.[lines[0].dataKey1]?.[0]?.[xAxisKey] !== undefined) {
        tickArraySmall = [
            data[0][lines[0].dataKey1][0][xAxisKey],
            data[0][lines[0].dataKey1][0][xAxisKey] + 8 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 16 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 23 * 3600,
        ];
        tickArrayMedium = [
            data[0][lines[0].dataKey1][0][xAxisKey],
            data[0][lines[0].dataKey1][0][xAxisKey] + 4 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 8 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 12 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 16 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 20 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 24 * 3600,
        ];
        tickArrayLarge = [
            data[0][lines[0].dataKey1][0][xAxisKey],
            data[0][lines[0].dataKey1][0][xAxisKey] + 2 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 4 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 6 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 8 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 10 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 12 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 14 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 16 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 18 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 20 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 22 * 3600,
            data[0][lines[0].dataKey1][0][xAxisKey] + 24 * 3600,
        ];
    }

    const [dotsChanged, setDotsChanged] = useState(0);
    useEffect(() => {
        setDotsChanged(dotsChanged + 1);
    }, [dots]);

    //Logic for normal data

    const tickInterval = Number(size === 'large' ? 0 : size === 'medium' ? 1 : 2);

    return isPredictiveData ? (
        <Box>
            <Box
                className={`${size}Axis`}
                ref={wrapperRef}
                sx={{
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: '600',
                    fontSize: size === 'large' ? '16px' : '12px',
                    lineHeight: size === 'large' ? '22px' : '16px',
                    color: '#424e54',
                    maxWidth: size === 'large' ? '960px' : size === 'medium' ? '420px' : '320px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                }}
            >
                <ResponsiveContainer height={maxHeight}>
                    <LineChart
                        margin={{
                            right: 10,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                            tickLine={false}
                            dataKey={xAxisKey}
                            ticks={
                                size === 'large' ? tickArrayLarge : size === 'medium' ? tickArrayMedium : tickArraySmall
                            }
                            allowDuplicatedCategory={false}
                            tickFormatter={(num) =>
                                `${new Date(num * 1000).toLocaleString('en-GB', {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}`
                            }
                            scale="time"
                            domain={[lowestValue, highestValue]}
                        />
                        <YAxis
                            stroke="black"
                            tickLine={false}
                            tick={<YChannelValueLabel yAxisUnit={yAxisUnit} channelFont={channelFont} />}
                        />
                        {tooltipon}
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
                        {lines
                            .filter((line) => !_.includes(disable, line.dataKey))
                            .map((line, i) => {
                                const { [line.dataKey1]: actual } = data[i];
                                return (
                                    <Line
                                        type="monotone"
                                        key={`${line.dataLabel1}${dotsChanged}`}
                                        name={line.dataLabel1}
                                        data={actual}
                                        dataKey={yAxisKey}
                                        stroke={line.stroke}
                                        dot={
                                            dots && {
                                                fill: line.stroke,
                                            }
                                        }
                                        strokeWidth={lineStroke}
                                    />
                                );
                            })}
                        {lines
                            .filter((line) => !_.includes(disable, line.dataKey))
                            .map((line, i) => {
                                const { [line.dataKey2]: predict } = data[i];
                                return (
                                    <Line
                                        name={line.dataLabel2}
                                        key={`${line.dataLabel2}${dotsChanged}`}
                                        type="monotone"
                                        data={predict}
                                        dataKey={yAxisKey}
                                        stroke={line.stroke}
                                        dot={
                                            dots && {
                                                fill: line.stroke,
                                            }
                                        }
                                        strokeDasharray="3 3"
                                        strokeWidth={lineStroke}
                                    />
                                );
                            })}
                        {/* ref line boundary of underlay  */}
                        {underlayLine && underlays === 'horizontal' && (
                            <>
                                <ReferenceLine
                                    y={ThresholdOne}
                                    stroke="#424E54"
                                    label={
                                        <CustomRefLabel
                                            pos="y"
                                            size={size}
                                            refLineStyle="text"
                                            yRefLabelText={underlayTextOne || 'Warning'}
                                            width="100%"
                                        />
                                    }
                                />
                                <ReferenceLine
                                    y={ThresholdTwo}
                                    stroke="#424E54"
                                    label={
                                        <CustomRefLabel
                                            pos="y"
                                            size={size}
                                            refLineStyle="text"
                                            yRefLabelText={underlayTextTwo || 'Critical'}
                                            width="100%"
                                        />
                                    }
                                />
                            </>
                        )}
                        {underlayLine && underlays === 'vertical' && (
                            <>
                                <ReferenceLine
                                    x={StartOfRange}
                                    stroke="#424E54"
                                    label={
                                        <CustomRefLabel
                                            pos="x"
                                            size={size}
                                            refLineStyle="text"
                                            xRefLabelText={underlayTextOne}
                                            width="100%"
                                        />
                                    }
                                />
                                <ReferenceLine
                                    x={EndOfRange}
                                    stroke="#424E54"
                                    label={
                                        <CustomRefLabel
                                            pos="x"
                                            size={size}
                                            refLineStyle="text"
                                            xRefLabelText={underlayTextTwo}
                                            width="100%"
                                        />
                                    }
                                />
                            </>
                        )}
                        <ReferenceLine y={0} stroke="#424E54" />
                        {/* {xRefLineValue && (
                            <ReferenceLine
                                x={xRefLineValue}
                                // x={String(xRefLineValue).length === 0 ? 'Fri' : xRefLineValue}
                                stroke="#424E54"
                                label={<CustomRefLabel xRefLabelText={xRefLabelText} />}
                            />
                        )}
                        {yRefLineValue && (
                            <ReferenceLine
                                y={yRefLineValue}
                                // x={String(xRefLineValue).length === 0 ? 'Fri' : xRefLineValue}
                                stroke="#424E54"
                                label={<CustomRefLabel yRefLabelText={yRefLabelText} />}
                            />
                        )} */}
                        {yRefLineValue && (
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
                        {xRefLineValue && (
                            <ReferenceLine
                                x={String(xRefLineValue).length === 0 ? 'Fri' : xRefLineValue}
                                stroke="black"
                                label={
                                    <CustomRefLabel
                                        refLineStyle={xRefLineStyle}
                                        pos="x"
                                        xRefLabelText={xRefLabelText}
                                        width="100%"
                                        isOutside={false}
                                        size={size}
                                    />
                                }
                            />
                        )}
                    </LineChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    ) : (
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

                        {!hasNegativeDatakey && (
                            <>
                                <XAxis
                                    stroke="black"
                                    tickLine={false}
                                    dataKey={xAxisKey}
                                    interval={tickInterval}
                                    tick={<XChannelValueLabel channelFont={channelFont} />}
                                />

                                <YAxis
                                    stroke="black"
                                    tickLine={false}
                                    tick={<YChannelValueLabel yAxisUnit={yAxisUnit} channelFont={channelFont} />}
                                    {...(useMinMaxDomain && { domain: [lowestValue, highestValue] })}
                                    />
                            </>
                        )}
                        {hasNegativeDatakey && (
                            <>
                                <YAxis
                                    stroke="black"
                                    tickLine={false}
                                    tick={<YChannelValueLabel yAxisUnit={yAxisUnit} channelFont={channelFont} />}
                                />
                                <XAxis
                                    tickLine={false}
                                    dataKey={xAxisKey}
                                    interval={tickInterval}
                                    tick={{ fill: '#424E54' }}
                                    stroke="#D5D8DA"
                                    strokeDasharray="3 3"
                                />
                            </>
                        )}

                        {legendOn}
                        {tooltipon}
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
                        {lines
                            .filter((line) => !_.includes(disable, line.dataKey))
                            .map((line) => (
                                <Line
                                    // key={`${line.dataKey}${disable.length}`}
                                    dataKey={line.dataKey}
                                    stroke={line.stroke}
                                    dot={
                                        dots && {
                                            fill: line.stroke,
                                        }
                                    }
                                    strokeWidth={lineStroke}
                                    activeDot={{
                                        r: 6,
                                        onMouseOver: () => {
                                            setActiveLine([line]);
                                        },
                                        onMouseLeave: () => {
                                            setActiveLine([]);
                                        },
                                    }}
                                />
                            ))}

                        {/* ref line boundary of underlay  */}
                        {underlayLine && underlays === 'horizontal' && (
                            <>
                                <ReferenceLine
                                    y={ThresholdOne}
                                    stroke="#424E54"
                                    label={
                                        <CustomRefLabel
                                            pos="y"
                                            size={size}
                                            refLineStyle="text"
                                            yRefLabelText={underlayTextOne || 'Warning'}
                                            width="100%"
                                        />
                                    }
                                />
                                <ReferenceLine
                                    y={ThresholdTwo}
                                    stroke="#424E54"
                                    label={
                                        <CustomRefLabel
                                            pos="y"
                                            size={size}
                                            refLineStyle="text"
                                            yRefLabelText={underlayTextTwo || 'Critical'}
                                            width="100%"
                                        />
                                    }
                                />
                            </>
                        )}
                        {underlayLine && underlays === 'vertical' && (
                            <>
                                <ReferenceLine
                                    x={StartOfRange}
                                    stroke="#424E54"
                                    label={
                                        <CustomRefLabel
                                            pos="x"
                                            size={size}
                                            refLineStyle="text"
                                            xRefLabelText={underlayTextOne}
                                            width="100%"
                                        />
                                    }
                                />
                                <ReferenceLine
                                    x={EndOfRange}
                                    stroke="#424E54"
                                    label={
                                        <CustomRefLabel
                                            pos="x"
                                            size={size}
                                            refLineStyle="text"
                                            xRefLabelText={underlayTextTwo}
                                            width="100%"
                                        />
                                    }
                                />
                            </>
                        )}
                        {yRefLineValue && (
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
                        {xRefLineValue && (
                            <ReferenceLine
                                x={String(xRefLineValue).length === 0 ? 'Fri' : xRefLineValue}
                                stroke="black"
                                label={
                                    <CustomRefLabel
                                        refLineStyle={xRefLineStyle}
                                        pos="x"
                                        xRefLabelText={xRefLabelText}
                                        width="100%"
                                        isOutside={false}
                                        size={size}
                                    />
                                }
                            />
                        )}
                        <ReferenceLine y={0} stroke="#424E54" />
                    </LineChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
};
