import React, { Fragment, useEffect, useRef, useState } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import Checkbox from '@mui/material/Checkbox';
import { Box, FormControlLabel, Typography, useTheme } from '@mui/material';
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
} from './types';
import { dataVisUnderlay } from '../../tokens';
import { CheckCircle, Warning, NotificationsActive } from '@mui/icons-material';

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

const CheckboxLegend = ({
    payload,
    disable,
    setDisable,
    checked,
    setChecked,
}: LineChartCheckboxLegendProps & {
    checked: boolean[];
    setChecked: React.Dispatch<React.SetStateAction<boolean[]>>;
}): JSX.Element => {
    const theme = useTheme();
    return (
        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px', paddingBottom: '16px' }}>
            {payload.map((entry, index) => {
                const { dataKey, color } = entry;
                return (
                    <FormControlLabel
                        key={dataKey}
                        control={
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
                                value={dataKey}
                            />
                        }
                        label={dataKey}
                        sx={{ color: theme?.palette.text.primary }}
                    />
                );
            })}
        </Box>
    );
};

// changes the default legend to a colored square and then the name of the data.
const CustomLegend = ({ payload }: LineChartCustomLegendProps): JSX.Element | null => {
    const theme = useTheme();

    if (!payload) {
        return null;
    }

    return (
        <Box
            sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '20px', paddingBottom: '24px' }}
        >
            {payload.map((item) => (
                <Box
                    key={item.dataKey}
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '8px',
                        fontFamily: 'Open Sans',
                        fontStyle: 'normal',
                        fontWeight: 400,
                        fontSize: '14px',
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            width: '12px',
                            height: '12px',
                            backgroundColor: item.color,
                            borderRadius: '50%',
                        }}
                    />
                    <Typography color={theme?.palette.text.primary}>{item.value}</Typography>
                </Box>
            ))}
        </Box>
    );
};

// Create custom y axis tick with units.  Uses the BLUI channel value style
const YChannelValueLabel = ({
    y,
    payload,
    yAxisUnit,
    channelFont,
}: LineChartYChannelValueLabelProps): JSX.Element => {
    const labelHeight = 20;
    const ypos = y - labelHeight / 2;
    return (
        <foreignObject x="0" y={ypos} width={'60px'} height={`${labelHeight}px`}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                }}
            >
                <ChannelValue
                    value={payload.value}
                    units={yAxisUnit}
                    fontSize={channelFont}
                    unitSpace="auto"
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </Box>
        </foreignObject>
    );
};

// Create custom x axis tick.  Uses the BLUI channel value style
// const XChannelValueLabel = ({ x, y, payload, channelFont }: LineChartXChannelValueLabelProps): JSX.Element => {
//     const theme = useTheme();

//     // Convert the payload value to a human-readable date format if it's a timestamp
//     const formattedValue =
//         typeof payload?.value === 'number'
//             ? new Date(payload.value * 1000).toLocaleString('en-GB', {
//                   hour: '2-digit',
//                   minute: '2-digit',
//               })
//             : payload.value;

//     return (
//         // <foreignObject x={x - 12} y={y} width="100px" height="417px">
//         // <foreignObject x={(x ?? 0) - 12} y={y} width="80px" height="30px">
//         //     <ChannelValue
//         //         value={formattedValue}
//         //         fontSize={channelFont}
//         //         unitSpace="hide"
//         //         justify-content="flex-start"
//         //         flex-wrap="wrap"
//         //         placeholder={undefined}
//         //         onPointerEnterCapture={undefined}
//         //         onPointerLeaveCapture={undefined}
//         //         color={theme?.palette.text.primary}
//         //     />
//         // </foreignObject>
//         <foreignObject x={x} y={y} width="100px" height="417px">
//             <ChannelValue
//                 value={formattedValue}
//                 fontSize={channelFont}
//                 unitSpace="hide"
//                 justify-content="flex-start"
//                 flex-wrap="wrap"
//                 placeholder={undefined}
//                 onPointerEnterCapture={undefined}
//                 onPointerLeaveCapture={undefined}
//                 color={'red'}
//             />
//         </foreignObject>
//     );
// };

// const XChannelValueLabel = ({ x, y, payload, channelFont }: LineChartXChannelValueLabelProps): JSX.Element => {
//     const theme = useTheme();
//     const formattedValue =
//         typeof payload?.value === 'number'
//             ? new Date(payload.value * 1000).toLocaleString('en-GB', { hour: '2-digit', minute: '2-digit' })
//             : payload?.value;

//     return (
//         <text
//             x={x+24}
//             y={y}
//             dy={16}
//             textAnchor="middle"
//             fill={theme.palette.text.primary}
//             fontFamily="Open Sans"
//             fontSize={channelFont}
//             width={48}
//             style={{ backgroundColor: 'red' }}
//         >
//             {formattedValue}
//         </text>
//     );
// };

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
    const theme = useTheme();
    // Check for dark mode using multiple methods for compatibility
    const isDarkMode = theme.palette.mode === 'dark';

    if (active && (payload?.length ?? 0) > 0) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '16px',
                    gap: '8px',
                    background: theme.palette.background.paper,
                    border: `1px solid rgba(77, 92, 106, 0.12)`,
                    boxShadow: isDarkMode
                        ? '0 0 2px 0 rgba(0, 0, 0, 0.48), 0 8px 16px 0 rgba(0, 0, 0, 0.48), 0 10px 32px 0 rgba(0, 0, 0, 0.48)'
                        : '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 8px 16px 0 rgba(0, 0, 0, 0.12), 0 10px 32px 0 rgba(0, 0, 0, 0.12)',
                    borderRadius: '4px',
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '20px',
                    color: theme.palette.text.primary,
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
                                color={theme.palette.text.primary}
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
    const theme = useTheme();
    // Check for dark mode using multiple methods for compatibility
    const isDarkMode = theme.palette.mode === 'dark';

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
                    background: theme.palette.background.paper,
                    border: `1px solid rgba(77, 92, 106, 0.12)`,
                    boxShadow: isDarkMode
                        ? '0 0 2px 0 rgba(0, 0, 0, 0.48), 0 8px 16px 0 rgba(0, 0, 0, 0.48), 0 10px 32px 0 rgba(0, 0, 0, 0.48)'
                        : '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 8px 16px 0 rgba(0, 0, 0, 0.12), 0 10px 32px 0 rgba(0, 0, 0, 0.12)',
                    borderRadius: '4px',
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '20px',
                    color: theme.palette.text.primary,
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
                            color={theme.palette.text.primary}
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
    const theme = useTheme();
    // Check for dark mode using multiple methods for compatibility
    const isDarkMode = theme.palette.mode === 'dark';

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
                    background: theme.palette.background.paper,
                    border: `1px solid rgba(77, 92, 106, 0.12)`,
                    boxShadow: isDarkMode
                        ? '0 0 2px 0 rgba(0, 0, 0, 0.48), 0 8px 16px 0 rgba(0, 0, 0, 0.48), 0 10px 32px 0 rgba(0, 0, 0, 0.48)'
                        : '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 8px 16px 0 rgba(0, 0, 0, 0.12), 0 10px 32px 0 rgba(0, 0, 0, 0.12)',
                    borderRadius: '4px',
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '20px',
                    color: theme.palette.text.primary,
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


const CircleLegend = ({ payload }: LineChartCustomLegendProps): JSX.Element => (
        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}>
            {payload.map((entry) => {
                const { dataKey, color } = entry;
                return (
                    <Box
                        key={dataKey}
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: '8px',
                        }}
                    >
                        <Box
                            sx={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                backgroundColor: color,
                            }}
                        />
                        <Typography sx={{ fontWeight: 400, fontSize: '16px' }}>{dataKey}</Typography>
                    </Box>
                );
            })}
        </Box>
    );

    // const CheckboxLegend = ({
    //     payload,
    //     disable,
    //     checked,
    //     handleLegendChange,
    //     setDisable,
    // }: LineChartCheckboxLegendProps): JSX.Element => (
    //     <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingBottom: '30px' }}>
    //         {payload.map((entry, index) => {
    //             const { dataKey, color } = entry;
    //             return (
    //                 <Box
    //                     key={dataKey}
    //                     sx={{
    //                         display: 'flex',
    //                         flexDirection: 'row',
    //                         lineHeight: '20px',
    //                         height: '20px',
    //                         paddingRight: '30px',
    //                     }}
    //                 >
    //                     <Checkbox
    //                         checked={checked ? checked[index] : false}
    //                         name={dataKey}
    //                         sx={{
    //                             color,
    //                             '&.Mui-checked': {
    //                                 color: { color },
    //                             },
    //                             '&:hover': {
    //                                 backgroundColor: 'transparent',
    //                             },
    //                         }}
    //                         onClick={() => {
    //                             handleLegendClick(dataKey, disable, setDisable);
    //                             if (handleLegendChange) {
    //                                 handleLegendChange(index);
    //                             }
    //                         }}
    //                     />
    //                     <Typography sx={{ fontWeight: 400, fontSize: '16px' }}>{dataKey}</Typography>
    //                 </Box>
    //             );
    //         })}
    //     </Box>
    // );

    const XChannelValueLabel = ({ x, y, payload, channelFont }: LineChartXChannelValueLabelProps): JSX.Element => (
        <foreignObject x={x - 12} y={y} width="100px" height="417px">
            <ChannelValue
                value={payload.value}
                fontSize={channelFont}
                unitSpace="show"
                justify-content="flex-start"
                flex-wrap="wrap"
                placeholder={undefined}
                onPointerEnterCapture={undefined}
                onPointerLeaveCapture={undefined}
            />
        </foreignObject>
    );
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
        thresholdOneIcon,
        thresholdTwoIcon,
        criticalRangeIcon,
    } = props;
    const theme = useTheme();
    const channelFont = size === 'large' ? 16 : 12;

    const isPredictiveData = type === 'predictive' && data[0]?.[lines[0].dataKey1]?.[0]?.[xAxisKey] !== undefined;
    const [disable, setDisable] = useState<string[]>([]);
    const [activeLine, setActiveLine] = useState<Array<{ dataKey: string }>>([]);
    const lineStroke = Number(size === 'large' ? 3 : size === 'medium' ? 2 : 1);
    const wrapperRef = useRef();
    const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;
    const [checked, setChecked] = useState(lines.map(() => true));
    const tickInterval = Number(size === 'large' ? 0 : size === 'medium' ? 1 : 2);

    // const legendOn: JSX.Element | null = ((): JSX.Element | null => {
    //     if (legendType === 'interactive') {
    //         return (
    //             <Legend
    //                 className="legend-label"
    //                 layout="horizontal"
    //                 verticalAlign="top"
    //                 content={() => (
    //                     <CheckboxLegend
    //                         payload={lines?.map((line) => ({
    //                             dataKey: line.dataKey,
    //                             color: line.stroke ?? '',
    //                             value: 'dataLabel' in line ? (line.dataLabel ?? line.dataKey) : line.dataKey,
    //                         }))}
    //                         disable={disable}
    //                         setDisable={setDisable}
    //                         checked={checked}
    //                         setChecked={setChecked}
    //                     />
    //                 )}
    //             />
    //         );
    //     } else if (legendType === 'standard') {
    //         return (
    //             <Legend
    //                 verticalAlign="top"
    //                 // height={48}
    //                 align="center"
    //                 layout="horizontal"
    //                 content={() => (
    //                     <CustomLegend
    //                         payload={lines?.map((line) => ({
    //                             dataKey: line.dataKey,
    //                             color: line.stroke ?? '',
    //                             value: 'dataLabel' in line ? (line.dataLabel ?? line.dataKey) : line.dataKey,
    //                         }))}
    //                     />
    //                 )}
    //                 wrapperStyle={{ display: 'flex', justifyContent: 'left' }}
    //             />
    //         );
    //     }
    //     return null;
    // })();

    const tooltipon: JSX.Element | null = ((): JSX.Element | null => {
        if (tooltipType === 'none') return null;

        if (isPredictiveData && tooltipType === 'single') {
            // For predictive data, use MultiPointTooltipWithHeadingEpoch
            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={<MultiPointTooltipWithHeadingEpoch xAxisKey={xAxisKey} yAxisUnit={yAxisUnit ?? ''} />}
                    cursor={{
                        stroke: theme.palette.text.primary,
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
                        stroke: theme.palette.text.primary,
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
                    content={<MultiPointTooltipWithHeading xAxisKey={xAxisKey} yAxisUnit={yAxisUnit ?? ''} />}
                    cursor={{
                        stroke: theme.palette.text.primary,
                        strokeWidth: 1,
                        strokeDasharray: '6 6',
                    }}
                />
            );
        }

        return null;
    })();

    const lowestValue = isPredictiveData
        ? FindMinAndMaxXAxisValuesPrediction({ data, lines, xAxisKey }).min
        : FindMinAndMaxYAxisValues({ array: data, lines }).min;

    const highestValue = isPredictiveData
        ? FindMinAndMaxXAxisValuesPrediction({ data, lines, xAxisKey }).max
        : FindMinAndMaxYAxisValues({ array: data, lines }).max;

    const [calculatedThresholdOne, calculatedThresholdTwo, calculatedStartOfRange, calculatedEndOfRange] =
        isPredictiveData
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

    const legendPayload = lines?.map((line) => ({
                                dataKey: line.dataKey,
                                color: line.stroke ?? '',
                                value: 'dataLabel' in line ? (line.dataLabel ?? line.dataKey) : line.dataKey,
                            }));

    const handleLegendChange = (index: number): void => {
        setChecked((prevChecked) => {
            const newStateCheck = [...prevChecked];
            newStateCheck[index] = !prevChecked[index];
            return newStateCheck;
        });
    };

    return (
        <Box
            className={`${size}Axis`}
            ref={wrapperRef}
            sx={{
                maxWidth: size === 'large' ? '1080px' : size === 'medium' ? '540px' : '440px',
            }}
        >
            {legendType &&
                (legendType === 'standard' ? (
                        <CircleLegend payload={legendPayload} />
                    ) : (
                        legendType === 'interactive' && (
                        <CheckboxLegend
                        payload={legendPayload}
                        disable={disable}
                        setDisable={setDisable}
                        checked={checked}
                        handleLegendChange={handleLegendChange}
                        setChecked={setChecked} 
                    />
                )))}
            <ResponsiveContainer height={maxHeight}>
                <RechartsLineChart
                    data={isPredictiveData ? undefined : data}
                    margin={{
                        left: size === 'large' ? 16 : 8,
                        right: size === 'large' ? 16 : 8,
                        top: 18,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                        tickLine={false}
                        dataKey={xAxisKey}
                        ticks={size === 'large' ? tickArrayLarge : size === 'medium' ? tickArrayMedium : tickArraySmall}
                        allowDuplicatedCategory={false}
                        tickFormatter={
                            isPredictiveData
                                ? (num: number): string =>
                                      `${new Date(num * 1000).toLocaleString('en-GB', {
                                          hour: '2-digit',
                                          minute: '2-digit',
                                      })}`
                                : undefined
                        }
                        scale={isPredictiveData ? 'time' : undefined}
                        domain={isPredictiveData ? [lowestValue, highestValue] : undefined}
                        // interval={!isPredictiveData ? (size === 'large' ? 0 : size === 'medium' ? 1 : 2) : undefined}
                        tick={<XChannelValueLabel channelFont={channelFont} x={0} y={0} payload={undefined} />}
                        stroke={data.some((item) => lines.some((line) => item[line.dataKey] < 0)) ? '#D5D8DA' : 'black'}
                        strokeDasharray={
                            data.some((item) => lines.some((line) => item[line.dataKey] < 0)) ? '3 3' : undefined
                        }
                        axisLine={false}
                        interval={tickInterval}
                    />
                    <YAxis
                        tickLine={false}
                        tickMargin={10}
                        interval={0}
                        tick={(tickProps) => (
                            <YChannelValueLabel
                                {...tickProps}
                                yAxisUnit={yAxisUnit ?? ''}
                                channelFont={channelFont}
                            />
                        )}
                        {...(useMinMaxDomain && {
                            domain: [
                                FindMinAndMaxYAxisValues({ array: data, lines }).min,
                                FindMinAndMaxYAxisValues({ array: data, lines }).max,
                            ],
                        })}
                        axisLine={false}
                    />
                    {tooltipon}
                    {/* {legendOn} */}
                    {underlays === 'horizontal' ? (
                        <>
                            <ReferenceArea
                                fill="#CA3C3D1A"
                                fillOpacity="1"
                                y1={ThresholdTwo}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: theme.palette.error.main,
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {criticalRangeIcon || <NotificationsActive fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                            <ReferenceArea
                                fill="#F0CB2F1A"
                                fillOpacity="1"
                                y1={ThresholdOne}
                                y2={ThresholdTwo}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: theme.palette.warning.main,
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {thresholdTwoIcon || <Warning fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                            <ReferenceArea
                                fill="#39B6201A"
                                fillOpacity="1"
                                y2={ThresholdOne}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: dataVisUnderlay.normal,
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {thresholdOneIcon || <CheckCircle fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                        </>
                    ) : underlays === 'vertical' ? (
                        <>
                            <ReferenceArea
                                fill="#F1F8FA"
                                fillOpacity="1"
                                x2={StartOfRange}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: theme.palette.error.main,
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {criticalRangeIcon || <NotificationsActive fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                            <ReferenceArea
                                fill="#fffcf2"
                                fillOpacity="1"
                                x1={StartOfRange}
                                x2={EndOfRange}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: theme.palette.warning.main,
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {thresholdTwoIcon || <Warning fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                            <ReferenceArea
                                fill="#F1F8FA"
                                fillOpacity="1"
                                x1={EndOfRange}
                                label={({ viewBox }) => (
                                    <foreignObject
                                        x={(viewBox.x || 0) + 4}
                                        y={(viewBox.y || 0) + 4}
                                        width={16}
                                        height={16}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: dataVisUnderlay.normal,
                                                '& svg': {
                                                    width: 14,
                                                    height: 14,
                                                },
                                            }}
                                        >
                                            {thresholdOneIcon || <CheckCircle fontSize="small" />}
                                        </Box>
                                    </foreignObject>
                                )}
                            />
                        </>
                    ) : null}
                    {lines
                        .filter((line) => !_.includes(disable, line.dataKey))
                        .map((line, i) => {
                            if (isPredictiveData && 'dataKey1' in line && 'dataKey2' in line) {
                                const { [line.dataKey1]: actual, [line.dataKey2]: predict } = data[i];
                                return (
                                    <Fragment key={`${line.dataKey1}`}>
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
                                    </Fragment>
                                );
                            }
                            return (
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
                            );
                        })}
                    {/* Reference lines */}
                    {underlayLine && underlays === 'horizontal' && (
                        <>
                            <ReferenceLine
                                y={ThresholdOne}
                                stroke={theme.palette.text.primary}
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
                                stroke={theme.palette.text.primary}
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
                                stroke={theme.palette.text.primary}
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
                                stroke={theme.palette.text.primary}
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
                            stroke={theme.palette.text.primary}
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
                            stroke={theme.palette.text.primary}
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
            </ResponsiveContainer>
        </Box>
    );
};
