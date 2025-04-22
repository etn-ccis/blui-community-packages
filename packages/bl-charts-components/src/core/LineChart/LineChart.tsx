import React, { useEffect, useRef, useState } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import Checkbox from '@mui/material/Checkbox';
import { Box, Typography } from '@mui/material';
import {
    LineChart as RechartsLineChart,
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
import {
    LineChartProps,
    LineChartXChannelValueLabelProps,
    LineChartYChannelValueLabelProps,
    LineChartCustomRefLabelProps,
    LineChartCheckboxLegendProps,
    UnderLayValuesProps,
    FindMinAndMaxYAxisValuesProps,
    LineChartMultiPointTooltipWithHeadingProps,
    MultiPointTooltipWithHeadingEpochProps,
    FindMinAndMaxXAxisValuesPredictionProps,
    UnderLayValuesForTimeDataPredictionProps,
    LineChartCustomLegendProps,
    SinglePointTooltipWithHeadingProps,
    TooltipDataGranularityProps,
} from './types';
import { TimeSelector } from '../TimeSelector';
import moment from 'moment';

//----------------------------------------------------------------------------------------------------
//                                       Common Custom functions
//----------------------------------------------------------------------------------------------------

// handleLegendClick, handleLegendChange, CheckboxLegend all work togther.
//The click and change functions are accessing within the CheckboxLegend funtion. These functions create the clickable legend.

const handleLegendClick = (
    dataKey: string,
    disable: string[],
    setDisable: React.Dispatch<React.SetStateAction<string[]>>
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

const TooltipDataGranularity = ({
    active,
    payload = [],
    xAxisKey,
    lines,
    granularity,
}: TooltipDataGranularityProps): JSX.Element => {
    if (active && payload.length > 0) {
        let time = '';
        switch (granularity) {
            case 'day':
                time = `${new Date(payload[0].payload[xAxisKey]).toLocaleString('en-GB', {
                    hour: '2-digit',
                    minute: '2-digit',
                })}`;
                break;
            case 'week':
                time = payload[0].payload[xAxisKey];
                break;
            case 'month':
                time = payload[0].payload[xAxisKey] + payload[0].payload.monthName;
                break;
            default:
                time = ((): string => {
                    const currentYear = new Date().getFullYear();
                    const initialDate = new Date(currentYear, 0);
                    const date = new Date(initialDate.setDate(payload[0].payload[xAxisKey])).toLocaleString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                    });
                    return date;
                })();
        }

        const t = time;

        return (
            <Box
                className="tooltip"
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    p: '16px',
                    gap: '8px',
                    backgroundColor: '#ffffff',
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
                {lines.map((line, index) => (
                    <Box
                        key={line.stroke}
                        className="tooltip2"
                        sx={{ display: 'flex', flexDirection: 'row', p: '5px 0' }}
                    >
                        <Box
                            sx={{
                                width: '14px',
                                height: '14px',
                                backgroundColor: `${line.stroke}`,
                                borderRadius: '50%',
                            }}
                        />
                        <Typography variant="body2" sx={{ left: '10px', bottom: '3px', position: 'relative' }}>
                            {payload[index]?.name}
                        </Typography>
                        <Box
                            sx={{
                                pl: '50px',
                                bottom: '3px',
                                position: 'relative',
                                float: 'right',
                                ml: 'auto',
                                mr: 0,
                            }}
                        >
                            <ChannelValue
                                key={line.dataKey}
                                value={payload[0].payload[line.dataKey]}
                                unitSpace="hide"
                                color="#424E54"
                                placeholder={undefined}
                                onPointerEnterCapture={undefined}
                                onPointerLeaveCapture={undefined}
                            />
                        </Box>
                    </Box>
                ))}
            </Box>
        );
    }
    return null;
};

const CheckboxLegend = ({
    payload,
    disable,
    setDisable,
    checked,
    setChecked,
}: LineChartCheckboxLegendProps & {
    checked: boolean[];
    setChecked: React.Dispatch<React.SetStateAction<boolean[]>>;
}): JSX.Element => (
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
// changes the default legend to a colored square and then the name of the data.
const CustomLegend = ({ payload }: LineChartCustomLegendProps): JSX.Element | null => {
    if (!payload) {
        return null;
    }

    return (
        <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '8px' }}>
            {payload.map((item) => (
                <Box
                    key={item.dataKey}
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
            ))}
        </Box>
    );
};

// Create custom y axis tick with units.  Uses the BLUI channel value style
const YChannelValueLabel = ({ y, payload, yAxisUnit, channelFont }: LineChartYChannelValueLabelProps): JSX.Element => {
    const ypos = (y ?? 0) - 10;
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

// Create custom x axis tick.  Uses the BLUI channel value style
const XChannelValueLabel = ({ x, y, payload, channelFont }: LineChartXChannelValueLabelProps): JSX.Element => {
    // Convert the payload value to a human-readable date format if it's a timestamp
    const formattedValue =
        typeof payload.value === 'number'
            ? new Date(payload.value * 1000).toLocaleString('en-GB', {
                  hour: '2-digit',
                  minute: '2-digit',
              })
            : payload.value;

    return (
        <foreignObject x={x - 12} y={y} width="100px" height="417px">
            <ChannelValue
                value={formattedValue}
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
// function for label of reference line both text and chip style
// Please be aware if you label text is long you may need to alter the css to accomodate the longer text.
const CustomRefLabel = ({
    refLineStyle,
    pos,
    viewBox,
    yRefLabelText,
    xRefLabelText,
    isOutside,
}: LineChartCustomRefLabelProps): JSX.Element => {
    const positionRef = (): number => (isOutside ? viewBox.width + 60 : viewBox.width - 10);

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
//                                    Custom functions for Standard Line Chart
//----------------------------------------------------------------------------------------------------

// function to return the highest and lowest value for the YAxis
const FindMinAndMaxYAxisValues = ({ array, lines }: FindMinAndMaxYAxisValuesProps): { min: number; max: number } => {
    const allValues: number[] = [];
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
const UnderLayValues = ({ data }: UnderLayValuesProps): [number, number, string, string] => {
    const dataValues: number[] = [];
    const length = Object.keys(data).length;
    const maxTick = Math.floor(length / 2);
    let verTickOne;
    let verTickTwo;

    for (let i = 0; i < length; i += 1) {
        const currentObject = data[i];
        verTickOne = data[maxTick - 2];
        verTickTwo = data[maxTick + 2];
        Object.keys(currentObject).forEach((key) => {
            if (Object.prototype.hasOwnProperty.call(currentObject, key)) {
                if (typeof currentObject[key] === 'number') {
                    dataValues.push(currentObject[key]);
                }
            }
        });
    }

    const MaxValue = Math.max(...dataValues);
    return [0.75 * MaxValue, 0.93 * MaxValue, verTickOne?.name ?? '', verTickTwo?.name ?? ''];
};

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
// The heading is the x-axis value.
const MultiPointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
}: LineChartMultiPointTooltipWithHeadingProps): JSX.Element | null => {
    if (active && (payload?.length ?? 0) > 0) {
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
                {payload?.[0]?.payload[xAxisKey]}
                {payload?.map((line, index) => (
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
                            {payload?.[index]?.name}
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
                                value={payload?.[0]?.payload[line.dataKey]}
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

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
const SinglePointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    lines,
}: SinglePointTooltipWithHeadingProps): JSX.Element | null => {
    if (active && (payload?.length ?? 0) > 0 && lines?.length > 0) {
        const hoveredLine = lines.find((line) => (payload ?? []).some((p) => p.dataKey === line.dataKey));
        if (!hoveredLine) return null;
        const hoveredPayload = (payload ?? []).find((p) => p.dataKey === hoveredLine.dataKey);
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
                            backgroundColor: hoveredPayload.stroke,
                            borderRadius: '50%',
                        }}
                    />
                    <Typography sx={{ left: '10px', bottom: '3px', position: 'relative' }}>
                        {hoveredPayload.name}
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
                            placeholder={undefined}
                            onPointerEnterCapture={undefined}
                            onPointerLeaveCapture={undefined}
                        />
                    </Box>
                </Box>
            </Box>
        );
    }
    return null;
};
//----------------------------------------------------------------------------------------------------
//                                        Custom functions for Predictive Line Chart
//----------------------------------------------------------------------------------------------------

// function to iterate through json array and return max
const getMaxPrediction = (arr: Array<Record<string, any>>, prop: string): Record<string, any> | undefined => {
    let max;
    for (let i = 0; i < arr.length; i += 1) {
        if (max === null || max === undefined || parseInt(arr[i][prop], 10) > parseInt(max[prop], 10)) {
            max = arr[i];
        }
    }
    return max;
};

// function to return the highest and lowest value for the XAxis. This is specific to the predictive data format
const FindMinAndMaxXAxisValuesPrediction = ({
    data,
    lines,
    xAxisKey,
}: FindMinAndMaxXAxisValuesPredictionProps): { min: number; max: number } => {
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
const UnderLayValuesForTimeDataPrediction = ({
    data,
    dataKey1,
    dataKey2,
    yAxisKey,
    xAxisKey,
}: UnderLayValuesForTimeDataPredictionProps): [number, number, string | number, string | number] => {
    let globalMax = 0;
    let startOfRange;
    let endOfRange;
    for (let i = 0; i < data.length; i += 1) {
        const { [dataKey1]: actual } = data[i];
        const { [dataKey2]: predict } = data[i];
        const maxActual = getMaxPrediction(actual, yAxisKey);
        const maxForecast = getMaxPrediction(predict, yAxisKey);
        globalMax = Math.max(globalMax, maxActual?.[yAxisKey] ?? 0, maxForecast?.[yAxisKey] ?? 0);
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
}: MultiPointTooltipWithHeadingEpochProps): JSX.Element | null => {
    if (active && (payload?.length ?? 0) > 0) {
        const time = (): string =>
            `${new Date((payload?.[0]?.payload?.[xAxisKey] ?? 0) * 1000).toLocaleString('en-GB', {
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
                {(payload ?? []).map((line, index) => (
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
                            {payload?.[index]?.name ?? ''}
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
                                value={payload?.[0]?.payload?.[line.dataKey]?.toFixed(2) ?? ''}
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

//----------------------------------------------------------------------------------------------------
//                                        Chart Code
//----------------------------------------------------------------------------------------------------

export const LineChart: React.FC<LineChartProps> = (props) => {
    const {
        type,
        lines,
        xAxisKey,
        data,
        yAxisUnit,
        tooltipType = 'none',
        dots = false,
        legendType = 'none',
        size = 'medium',
        yAxisKey,
        underlays,
        underlayLine = false,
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
        useMinMaxDomain = false,
    } = props;
    const isDynamicData = type === 'dynamic';
    const isPredictiveData = type === 'predictive' && data[0]?.[lines[0].dataKey1]?.[0]?.[xAxisKey] !== undefined;
    const channelFont = size === 'large' ? 16 : 12;
    const [disable, setDisable] = useState<string[]>([]);
    const [activeLine, setActiveLine] = useState<Array<{ dataKey: string }>>([]);
    const lineStroke = Number(size === 'large' ? 3 : size === 'medium' ? 2 : 1);
    const wrapperRef = useRef();
    const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;
    const [checked, setChecked] = useState(lines.map(() => true));
    const [granularity, setGranularity] = useState<'day' | 'week' | 'month' | 'year'>('day');
    const [searchCurrent, setSearchCurrent] = useState(true);
    const [graphData, setGraphData] = useState<any[]>([]);

    const legendOn: JSX.Element | null = ((): JSX.Element | null => {
        if (isDynamicData) {
            return (
                <Legend
                    verticalAlign="top"
                    height={48}
                    align="left"
                    // @ts-ignore
                    content={(contentProps) => <CustomLegend payload={contentProps.payload || []} />}
                />
            );
        }
        if (legendType === 'interactive') {
            return (
                <Legend
                    className="legend-label"
                    layout="horizontal"
                    verticalAlign="top"
                    content={() => (
                        <CheckboxLegend
                            payload={lines?.map((line) => ({
                                dataKey: line.dataKey,
                                color: line.stroke ?? '',
                                value: 'dataLabel' in line ? (line.dataLabel ?? line.dataKey) : line.dataKey,
                            }))}
                            disable={disable}
                            setDisable={setDisable}
                            checked={checked}
                            setChecked={setChecked}
                        />
                    )}
                />
            );
        } else if (legendType === 'standard') {
            return (
                <Legend
                    verticalAlign="top"
                    height={48}
                    align="center"
                    layout="horizontal"
                    content={() => (
                        <CustomLegend
                            payload={lines?.map((line) => ({
                                dataKey: line.dataKey,
                                color: line.stroke ?? '',
                                value: 'dataLabel' in line ? (line.dataLabel ?? line.dataKey) : line.dataKey,
                            }))}
                        />
                    )}
                    wrapperStyle={{ display: 'flex', justifyContent: 'left' }}
                />
            );
        }
        return null;
    })();

    const tooltipon: JSX.Element | null = ((): JSX.Element | null => {
        if (tooltipType === 'none') return null;

        if (isDynamicData) {
            return (
                <Tooltip
                    cursor={{
                        stroke: '#E8EAEA',
                        strokeWidth: 1,
                        strokeDasharray: '6 6',
                    }}
                    wrapperStyle={{ outline: 'none' }}
                    content={<TooltipDataGranularity granularity={granularity} lines={lines} xAxisKey={xAxisKey} />}
                />
            );
        }

        if (isPredictiveData && tooltipType === 'single') {
            // For predictive data, use MultiPointTooltipWithHeadingEpoch
            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={<MultiPointTooltipWithHeadingEpoch xAxisKey={xAxisKey} yAxisUnit={yAxisUnit ?? ''} />}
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
                            yAxisUnit={yAxisUnit ?? ''}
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
            if (isDynamicData) {
                return (
                    <Tooltip
                        cursor={{
                            stroke: '#E8EAEA',
                            strokeWidth: 1,
                            strokeDasharray: '6 6',
                        }}
                        wrapperStyle={{ outline: 'none' }}
                        content={<TooltipDataGranularity granularity={granularity} lines={lines} xAxisKey={xAxisKey} />}
                    />
                );
            }

            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={<MultiPointTooltipWithHeading xAxisKey={xAxisKey} yAxisUnit={yAxisUnit ?? ''} />}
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

    const lowestValue = isDynamicData
        ? undefined
        : isPredictiveData
          ? FindMinAndMaxXAxisValuesPrediction({ data, lines, xAxisKey }).min
          : FindMinAndMaxYAxisValues({ array: data, lines }).min;

    const highestValue = isDynamicData
        ? undefined
        : isPredictiveData
          ? FindMinAndMaxXAxisValuesPrediction({ data, lines, xAxisKey }).max
          : FindMinAndMaxYAxisValues({ array: data, lines }).max;

    const [calculatedThresholdOne, calculatedThresholdTwo, calculatedStartOfRange, calculatedEndOfRange] = isDynamicData
        ? [undefined]
        : isPredictiveData
          ? UnderLayValuesForTimeDataPrediction({
                data,
                dataKey1: lines[0]?.dataKey1,
                dataKey2: lines[0]?.dataKey2,
                yAxisKey,
                xAxisKey,
            })
          : UnderLayValues({ data });

    // Use props if provided, otherwise use calculated values
    const ThresholdOne = thresholdOne ?? calculatedThresholdOne;
    const ThresholdTwo = thresholdTwo ?? calculatedThresholdTwo;
    const StartOfRange = startOfRange ?? calculatedStartOfRange;
    const EndOfRange = endOfRange ?? calculatedEndOfRange;

    let tickArraySmall: number[] = [];
    let tickArrayMedium: number[] = [];
    let tickArrayLarge: number[] = [];

    if (isDynamicData) {
        tickArrayMedium = [
            data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey],
            data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 4 * 3600000,
            data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 8 * 3600000,
            data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 12 * 3600000,
            data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 16 * 3600000,
            data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 20 * 3600000,
            data[searchCurrent ? 'partial' : 'full'].day[0][xAxisKey] + 23 * 3600000,
        ];
    }

    if (type === 'predictive') {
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
        setDotsChanged((prevDotsChanged) => prevDotsChanged + 1);
    }, [dots]);

    const xAxistimeFormatter = (tick): string => {
        if (granularity === 'day') {
            const thisDate = (num = tick): string =>
                `${new Date(num).toLocaleString('en-GB', {
                    hour: '2-digit',
                    minute: '2-digit',
                })}`;

            return thisDate();
        }
        if (granularity === 'year') {
            const thisDate = moment().dayOfYear(tick).format('MMM');
            return thisDate;
        }
        if (granularity === 'week' && tick.length > 0) return tick.substring(0, 3);
        return tick;
    };

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    /* function adds dummy data to the end if the time period is not
       complete also conevrt data to required format */
    const modifyData = (): void => {
        const deepDataCopy = JSON.parse(JSON.stringify(data[searchCurrent ? 'partial' : 'full'][granularity]));

        let startOfPadding = 0;
        // get month Name for tooltip
        const monthName =
            granularity === 'month'
                ? new Date(deepDataCopy[0][xAxisKey]).toLocaleString('default', {
                      month: 'short',
                  })
                : '';
        switch (granularity) {
            case 'day': {
                const timeInterval = deepDataCopy[1][xAxisKey] - deepDataCopy[0][xAxisKey];
                const noOfPoints = 86400000 / (deepDataCopy[1][xAxisKey] - deepDataCopy[0][xAxisKey]);
                startOfPadding = deepDataCopy[0][xAxisKey] - timeInterval;

                for (let i = deepDataCopy.length - 1; i < noOfPoints; i += 1) {
                    const emptyElement = {};
                    const timestamp = deepDataCopy[deepDataCopy.length - 1][xAxisKey] + timeInterval;
                    emptyElement[xAxisKey] = timestamp;
                    if (deepDataCopy[i] === undefined) {
                        deepDataCopy.push(emptyElement);
                    }
                }
                break;
            }
            case 'week': {
                for (let i = 0; i < 7; i += 1) {
                    const emptyElement = {};
                    emptyElement[xAxisKey] = days[i];
                    if (deepDataCopy[i] === undefined) {
                        deepDataCopy.push(emptyElement);
                    } else if (deepDataCopy[i][xAxisKey] !== days[i]) {
                        deepDataCopy[i][xAxisKey] = days[i];
                    }
                }
                break;
            }
            default: {
                // year or month
                let daysInPeriod = 0;
                if (granularity === 'month') {
                    daysInPeriod = moment().subtract(1, 'days').daysInMonth();
                } else {
                    daysInPeriod = moment().subtract(1, 'days').isLeapYear() ? 366 : 365;
                }
                for (let i = 0; i < daysInPeriod; i += 1) {
                    const emptyElement = {};

                    emptyElement[xAxisKey] = i + 1;
                    // @ts-ignore
                    emptyElement.monthName = monthName;
                    if (deepDataCopy[i] === undefined) {
                        deepDataCopy.push(emptyElement);
                    } else if (deepDataCopy[i][xAxisKey] !== i + 1) {
                        deepDataCopy[i][xAxisKey] = i + 1;
                        deepDataCopy[i].monthName = monthName;
                    }
                }
                break;
            }
        }

        // pad either end of week and month data so first entry shows.
        if (granularity !== 'year') {
            const addFirst = JSON.parse(JSON.stringify(deepDataCopy[0]));
            addFirst[xAxisKey] = granularity === 'day' ? startOfPadding : '';
            addFirst.monthName = monthName;
            deepDataCopy.unshift(addFirst);

            const addLast = JSON.parse(JSON.stringify(deepDataCopy[deepDataCopy.length - 1]));
            addLast[xAxisKey] = '';
            deepDataCopy.push(addLast);
        }

        setGraphData(deepDataCopy);
    };

    useEffect(() => {
        if (isDynamicData) {
            modifyData();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data, searchCurrent, granularity]);

    const renderLineChart = (): JSX.Element => (
        <RechartsLineChart
            data={isDynamicData ? graphData : isPredictiveData ? undefined : data}
            margin={
                isDynamicData
                    ? {
                          top: 33,
                          right: 75,
                          left: 25,
                          bottom: 5,
                      }
                    : {
                          right: 10,
                      }
            }
            height={isDynamicData ? props.graphHeight : undefined}
            width={isDynamicData ? props.graphWidth : undefined}
        >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
                tickLine={false}
                dataKey={xAxisKey}
                ticks={
                    isDynamicData
                        ? granularity === 'day' && tickArrayMedium
                        : isPredictiveData
                          ? size === 'large'
                              ? tickArrayLarge
                              : size === 'medium'
                                ? tickArrayMedium
                                : tickArraySmall
                          : undefined
                }
                allowDataOverflow={isDynamicData}
                allowDuplicatedCategory={false}
                tickFormatter={
                    isDynamicData
                        ? xAxistimeFormatter
                        : isPredictiveData
                          ? (num: number): string =>
                                `${new Date(num * 1000).toLocaleString('en-GB', {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}`
                          : undefined
                }
                scale={isPredictiveData ? 'time' : undefined}
                domain={isPredictiveData ? [lowestValue, highestValue] : undefined}
                interval={
                    isDynamicData
                        ? granularity === 'week'
                            ? 0
                            : granularity === 'month'
                              ? 3
                              : granularity === 'year'
                                ? 30
                                : 'preserveEnd'
                        : size === 'large'
                          ? 0
                          : size === 'medium'
                            ? 1
                            : 2
                }
                tick={
                    !isDynamicData ? (
                        <XChannelValueLabel channelFont={channelFont} x={0} y={0} payload={undefined} />
                    ) : undefined
                }
                stroke={
                    isDynamicData
                        ? 'black'
                        : data.some((item) => lines.some((line) => item[line.dataKey] < 0))
                          ? '#D5D8DA'
                          : 'black'
                }
                strokeDasharray={
                    isDynamicData
                        ? undefined
                        : data.some((item) => lines.some((line) => item[line.dataKey] < 0))
                          ? '3 3'
                          : undefined
                }
                tickMargin={isDynamicData ? 16 : undefined}
            />
            <YAxis
                stroke="black"
                tickLine={false}
                tick={
                    isDynamicData ? undefined : (
                        <YChannelValueLabel yAxisUnit={yAxisUnit} channelFont={channelFont} y={0} payload={undefined} />
                    )
                }
                {...(useMinMaxDomain && {
                    domain: [
                        FindMinAndMaxYAxisValues({ array: data, lines }).min,
                        FindMinAndMaxYAxisValues({ array: data, lines }).max,
                    ],
                })}
            />
            {(!isDynamicData || (isDynamicData && props.tooltip)) && tooltipon}
            {(!isDynamicData || (isDynamicData && props.legend)) && legendOn}
            {!isDynamicData &&
                (underlays === 'horizontal' ? (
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
                ) : null)}
            {lines
                .filter((line) => !_.includes(disable, line.dataKey))
                .map((line, i) => {
                    if (isPredictiveData && 'dataKey1' in line && 'dataKey2' in line) {
                        const { [line.dataKey1]: actual, [line.dataKey2]: predict } = data[i];
                        return (
                            <>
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
                            </>
                        );
                    }
                    return (
                        <Line
                            key={`${line.dataKey}${disable.length}`}
                            type={isDynamicData ? 'linear' : undefined}
                            dataKey={line.dataKey}
                            stroke={line.stroke}
                            dot={
                                dots && {
                                    fill: line.stroke,
                                }
                            }
                            strokeWidth={type === 'dynamic' ? 3 : lineStroke}
                            activeDot={{
                                r: 6,
                                onMouseOver: () => {
                                    setActiveLine([line]);
                                },
                                onMouseLeave: () => {
                                    setActiveLine([]);
                                },
                            }}
                            isAnimationActive={!isDynamicData}
                        />
                    );
                })}
            {/* Reference lines */}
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
                    x={xRefLineValue}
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
        </RechartsLineChart>
    );

    return (
        <Box>
            <Box
                className={`${size}Axis`}
                ref={wrapperRef}
                sx={
                    !isDynamicData
                        ? {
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
                          }
                        : { fontFamily: 'Open Sans', fontStyle: 'normal', fontWeight: 400 }
                }
            >
                {isDynamicData ? (
                    <>
                        <TimeSelector
                            granularity={granularity}
                            setGranularity={setGranularity}
                            graphWidth={props.graphWidth || 900}
                            searchCurrent={searchCurrent}
                            setSearchCurrent={setSearchCurrent}
                        />
                        {renderLineChart()}
                    </>
                ) : (
                    <ResponsiveContainer height={maxHeight}>{renderLineChart()}</ResponsiveContainer>
                )}
            </Box>
        </Box>
    );
};
