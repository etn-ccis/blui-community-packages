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
    ChartTheme,
    ChartTokens,
} from './types';

//----------------------------------------------------------------------------------------------------
//                                       Theme tokens
//----------------------------------------------------------------------------------------------------

// Default Brightlayer UI data-visualization palette, used when a line has no explicit `stroke`.
// Values are sourced from the Figma data-vis tokens for each theme.
const DATA_VIS_PALETTE: Record<ChartTheme, string[]> = {
    light: ['#005EB8', '#A5B51C', '#E2721A', '#00998F', '#F0A920'],
    dark: ['#2D71D2', '#BCC92D', '#EB8F2B', '#00B2A9', '#F5BF33'],
};

// Resolve the full set of theme-aware style tokens for the chart.
const getChartTokens = (theme: ChartTheme): ChartTokens =>
    theme === 'dark'
        ? {
              text: '#FFFFFF',
              axisText: '#F5FAFF',
              grid: 'rgba(245, 250, 255, 0.12)',
              surface: '#11171D',
              tooltipBg: '#1B2028',
              tooltipBorder: '1px solid rgba(245, 250, 255, 0.12)',
              tooltipShadow:
                  '0px 0px 2px rgba(0, 0, 0, 0.48), 0px 8px 16px rgba(0, 0, 0, 0.48), 0px 10px 32px rgba(0, 0, 0, 0.48)',
              refLine: '#F5FAFF',
              refChipBg: '#F5FAFF',
              refChipText: '#11171D',
              checkboxUnchecked: '#727E84',
              palette: DATA_VIS_PALETTE.dark,
              underlayHorizontal: { danger: '#3A1F22', warning: '#33301A', normal: '#16301C' },
              underlayVertical: { edge: '#141C2B', center: '#241F12' },
          }
        : {
              text: '#353C44',
              axisText: '#353C44',
              grid: 'rgba(53, 60, 68, 0.12)',
              surface: 'transparent',
              tooltipBg: '#FFFFFF',
              tooltipBorder: '1px solid rgba(77, 92, 106, 0.12)',
              tooltipShadow:
                  '0px 0px 2px rgba(0, 0, 0, 0.12), 0px 8px 16px rgba(0, 0, 0, 0.12), 0px 10px 32px rgba(0, 0, 0, 0.12)',
              refLine: '#353C44',
              refChipBg: '#353C44',
              refChipText: '#FFFFFF',
              checkboxUnchecked: '#727E84',
              palette: DATA_VIS_PALETTE.light,
              underlayHorizontal: { danger: '#F9E8E8', warning: '#FDF9E6', normal: '#E7F6E4' },
              underlayVertical: { edge: '#EAF1FB', center: '#FEF6E6' },
          };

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
    tokens,
}: LineChartCheckboxLegendProps & {
    checked: boolean[];
    setChecked: React.Dispatch<React.SetStateAction<boolean[]>>;
}): JSX.Element => (
    <Box
        sx={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            gap: '24px',
            paddingBottom: '16px',
        }}
    >
        {payload.map((entry, index) => {
            const { dataKey, color } = entry;
            return (
                <Box
                    key={dataKey}
                    sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}
                >
                    <Checkbox
                        checked={checked[index]}
                        name={dataKey}
                        sx={{
                            width: '18px',
                            height: '18px',
                            p: 0,
                            color,
                            '&.Mui-checked': {
                                color,
                            },
                            '& .MuiSvgIcon-root': {
                                fontSize: '18px',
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
                    <Typography sx={{ fontWeight: 400, fontSize: '16px', color: tokens?.text ?? '#353C44' }}>
                        {dataKey}
                    </Typography>
                </Box>
            );
        })}
    </Box>
);
// changes the default legend to a colored square and then the name of the data.
const CustomLegend = ({ payload, tokens }: LineChartCustomLegendProps): JSX.Element | null => {
    if (!payload) {
        return null;
    }

    return (
        <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '24px' }}>
            {payload.map((item) => (
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '8px',
                        fontFamily: 'Open Sans',
                        fontSize: 16,
                        fontStyle: 'normal',
                        fontWeight: 400,
                        lineHeight: 'normal',
                        color: tokens?.text ?? '#353C44',
                    }}
                    key={item.dataKey}
                >
                    <Box
                        sx={{
                            width: '12px',
                            height: '12px',
                            backgroundColor: item.color,
                            borderRadius: '50%',
                        }}
                    />
                    {item.value}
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
    tokens,
}: LineChartYChannelValueLabelProps): JSX.Element => {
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
                color={tokens?.axisText ?? '#353C44'}
                placeholder={undefined}
                onPointerEnterCapture={undefined}
                onPointerLeaveCapture={undefined}
            />
        </foreignObject>
    );
};

// Create custom x axis tick.  Uses the BLUI channel value style
const XChannelValueLabel = ({ x, y, payload, channelFont, tokens }: LineChartXChannelValueLabelProps): JSX.Element => {
    // Convert the payload value to a human-readable date format if it's a timestamp
    const formattedValue =
        typeof payload.value === 'number'
            ? new Date(payload.value * 1000).toLocaleString('en-GB', {
                  hour: '2-digit',
                  minute: '2-digit',
              })
            : payload.value;

    const labelWidth = 100;

    return (
        <foreignObject x={(x ?? 0) - labelWidth / 2} y={y ?? 0} width={labelWidth} height="40px">
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
                <ChannelValue
                    value={formattedValue}
                    fontSize={channelFont}
                    unitSpace="hide"
                    color={tokens?.axisText ?? '#353C44'}
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </Box>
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
    tokens,
}: LineChartCustomRefLabelProps): JSX.Element => {
    const positionRef = (): number => (isOutside ? viewBox.width + 60 : viewBox.width - 10);
    const textColor = tokens?.text ?? '#353C44';
    const haloColor = tokens && tokens.surface !== 'transparent' ? tokens.surface : '#fff';
    const chipBg = tokens?.refChipBg ?? '#353C44';
    const chipText = tokens?.refChipText ?? '#ffffff';

    return refLineStyle === 'text' ? (
        <g>
            <text
                x={pos === 'y' ? positionRef() : viewBox.x}
                y={pos === 'y' ? viewBox.y : viewBox.y}
                fill={textColor}
                dy={pos === 'y' ? 3 : 0}
                dx={pos === 'y' ? 0 : -25}
                style={{
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: '600',
                    fontSize: '12px',
                    lineHeight: '16px',
                    textAlign: 'center',
                    borderColor: haloColor,
                    borderWidth: 5,
                    fill: textColor,
                    backgroundColor: haloColor,
                    textShadow: `1px 0 0 ${haloColor}, 0 -1px 0 ${haloColor}, 0 1px 0 ${haloColor}, -1px 0 0 ${haloColor}`,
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
                fill={chipBg}
            />
            <text
                x={pos === 'y' ? positionRef() : viewBox.x}
                y={pos === 'y' ? viewBox.y : viewBox.y}
                fill={chipText}
                dy={pos === 'y' ? 4 : 20}
                dx={pos === 'y' ? 11 : -23}
                style={{
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: '600',
                    fontSize: '12px',
                    lineHeight: '16px',
                    textAlign: 'center',
                    fill: chipText,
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
    tokens,
}: LineChartMultiPointTooltipWithHeadingProps): JSX.Element | null => {
    if (active && (payload?.length ?? 0) > 0) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '16px 24px',
                    gap: '12px',
                    background: tokens?.tooltipBg ?? '#ffffff',
                    border: tokens?.tooltipBorder ?? '1px solid rgba(77, 92, 106, 0.12)',
                    boxShadow: tokens?.tooltipShadow,
                    borderRadius: '8px',
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: 'normal',
                    color: tokens?.text ?? '#353C44',
                }}
            >
                {payload?.[0]?.payload[xAxisKey]}
                {payload?.map((line, index) => (
                    <Box
                        key={line.color}
                        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
                    >
                        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    width: '12px',
                                    height: '12px',
                                    backgroundColor: line.color,
                                    borderRadius: '50%',
                                }}
                            />
                            <Typography>{payload?.[index]?.name}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <ChannelValue
                                key={line.dataKey}
                                value={payload?.[0]?.payload[line.dataKey]}
                                units={yAxisUnit}
                                unitSpace="show"
                                color={tokens?.text ?? '#353C44'}
                                fontSize={16}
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

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
const SinglePointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    lines,
    tokens,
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
                    padding: '16px 24px',
                    gap: '12px',
                    background: tokens?.tooltipBg ?? '#ffffff',
                    border: tokens?.tooltipBorder ?? '1px solid rgba(77, 92, 106, 0.12)',
                    boxShadow: tokens?.tooltipShadow,
                    borderRadius: '8px',
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: 'normal',
                    color: tokens?.text ?? '#353C44',
                }}
            >
                {hoveredPayload.payload[xAxisKey]}
                <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                        <Box
                            sx={{
                                display: 'flex',
                                width: '12px',
                                height: '12px',
                                backgroundColor: hoveredPayload.stroke,
                                borderRadius: '50%',
                            }}
                        />
                        <Typography>{hoveredPayload.name}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <ChannelValue
                            key={hoveredLine.dataKey}
                            value={hoveredPayload.value}
                            units={yAxisUnit}
                            unitSpace="show"
                            color={tokens?.text ?? '#353C44'}
                            fontSize={16}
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
    tokens,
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
                    padding: '16px 24px',
                    gap: '12px',
                    background: tokens?.tooltipBg ?? '#ffffff',
                    border: tokens?.tooltipBorder ?? '1px solid rgba(77, 92, 106, 0.12)',
                    boxShadow: tokens?.tooltipShadow,
                    borderRadius: '8px',
                    fontFamily: 'Open Sans',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: 'normal',
                    color: tokens?.text ?? '#353C44',
                }}
            >
                {t}
                {(payload ?? []).map((line, index) => (
                    <Box
                        key={line.color}
                        sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
                    >
                        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    width: '12px',
                                    height: '12px',
                                    backgroundColor: line.color,
                                    borderRadius: '50%',
                                }}
                            />
                            <Typography>{payload?.[index]?.name ?? ''}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <ChannelValue
                                key={line.dataKey}
                                value={payload?.[0]?.payload?.[line.dataKey]?.toFixed(2) ?? ''}
                                units={yAxisUnit}
                                unitSpace="show"
                                color={tokens?.text ?? '#353C44'}
                                fontSize={16}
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
        theme = 'light',
        tooltipType = 'none',
        dots = false,
        legendType = 'none',
        size = 'medium',
        yAxisKey,
        underlays,
        underlayLine = false,
        thresholdOne,
        thresholdTwo,
        startOfRange,
        endOfRange,
        underlayTextOne,
        underlayTextTwo,
        useMinMaxDomain = false,
    } = props;
    const tokens = getChartTokens(theme);
    // Resolve a line's stroke colour, falling back to the theme data-vis palette when none is provided.
    const strokeFor = (line: { stroke?: string }, index: number): string =>
        line.stroke ?? tokens.palette[index % tokens.palette.length];
    const isPredictiveData = type === 'predictive' && data[0]?.[lines[0].dataKey1]?.[0]?.[xAxisKey] !== undefined;
    const channelFont = size === 'large' ? 16 : 12;
    const [disable, setDisable] = useState<string[]>([]);
    const [activeLine, setActiveLine] = useState<Array<{ dataKey: string }>>([]);
    const lineStroke = Number(size === 'large' ? 3 : size === 'medium' ? 2 : 1);
    const wrapperRef = useRef();
    const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;
    const [checked, setChecked] = useState(lines.map(() => true));

    const legendOn: JSX.Element | null = ((): JSX.Element | null => {
        if (legendType === 'interactive') {
            return (
                <Legend
                    className="legend-label"
                    layout="horizontal"
                    verticalAlign="top"
                    content={() => (
                        <CheckboxLegend
                            payload={lines?.map((line, index) => ({
                                dataKey: line.dataKey,
                                color: strokeFor(line, index),
                                value: 'dataLabel' in line ? (line.dataLabel ?? line.dataKey) : line.dataKey,
                            }))}
                            disable={disable}
                            setDisable={setDisable}
                            checked={checked}
                            setChecked={setChecked}
                            tokens={tokens}
                        />
                    )}
                />
            );
        } else if (legendType === 'standard') {
            return (
                <Legend
                    verticalAlign="top"
                    align="center"
                    layout="horizontal"
                    height={48}
                    content={() => (
                        <CustomLegend
                            payload={lines?.map((line, index) => ({
                                dataKey: line.dataKey,
                                color: strokeFor(line, index),
                                value: 'dataLabel' in line ? (line.dataLabel ?? line.dataKey) : line.dataKey,
                            }))}
                            tokens={tokens}
                        />
                    )}
                />
            );
        }
        return null;
    })();

    const tooltipon: JSX.Element | null = ((): JSX.Element | null => {
        if (tooltipType === 'none') return null;

        if (isPredictiveData && tooltipType === 'single') {
            // For predictive data, use MultiPointTooltipWithHeadingEpoch
            return (
                <Tooltip
                    wrapperStyle={{ outline: 'none' }}
                    content={
                        <MultiPointTooltipWithHeadingEpoch xAxisKey={xAxisKey} yAxisUnit={yAxisUnit ?? ''} tokens={tokens} />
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
                            yAxisUnit={yAxisUnit ?? ''}
                            lines={activeLine}
                            tokens={tokens}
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
                    content={<MultiPointTooltipWithHeading xAxisKey={xAxisKey} yAxisUnit={yAxisUnit ?? ''} tokens={tokens} />}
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

    return (
        <Box
            className={`${size}Axis`}
            ref={wrapperRef}
            sx={{
                fontFamily: 'Open Sans',
                fontStyle: 'normal',
                fontWeight: '600',
                fontSize: size === 'large' ? '16px' : '12px',
                lineHeight: size === 'large' ? '22px' : '16px',
                color: tokens.text,
                backgroundColor: tokens.surface,
                borderRadius: theme === 'dark' ? '8px' : 0,
                maxWidth: size === 'large' ? '960px' : size === 'medium' ? '540px' : '320px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: size === 'large' ? '16px 24px' : size === 'medium' ? '16px 24px' : '8px 16px',
            }}
        >
            <ResponsiveContainer height={maxHeight}>
                <RechartsLineChart
                    data={isPredictiveData ? undefined : data}
                    margin={{
                        right: 20,
                    }}
                >
                    <CartesianGrid stroke={tokens.grid} strokeDasharray="3 3" vertical={false} />
                    <XAxis
                        tickLine={false}
                        dataKey={xAxisKey}
                        ticks={
                            size === 'large' ? tickArrayLarge : size === 'medium' ? tickArrayMedium : tickArraySmall
                        }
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
                        interval={
                            !isPredictiveData ? (size === 'large' ? 0 : size === 'medium' ? 1 : 2) : undefined
                        }
                        tick={
                            <XChannelValueLabel channelFont={channelFont} x={0} y={0} payload={undefined} tokens={tokens} />
                        }
                        stroke={
                            data.some((item) => lines.some((line) => item[line.dataKey] < 0))
                                ? tokens.grid
                                : tokens.axisText
                        }
                        strokeDasharray={
                            data.some((item) => lines.some((line) => item[line.dataKey] < 0)) ? '3 3' : undefined
                        }
                        axisLine={false}
                    />
                    <YAxis
                        stroke={tokens.axisText}
                        tickLine={false}
                        tick={
                            <YChannelValueLabel
                                yAxisUnit={yAxisUnit ?? ''}
                                channelFont={channelFont}
                                y={0}
                                payload={undefined}
                                tokens={tokens}
                            />
                        }
                        {...(useMinMaxDomain && {
                            domain: [
                                FindMinAndMaxYAxisValues({ array: data, lines }).min,
                                FindMinAndMaxYAxisValues({ array: data, lines }).max,
                            ],
                        })}
                        axisLine={false}
                    />
                    {tooltipon}
                    {legendOn}
                    {underlays === 'horizontal' ? (
                        <>
                            <ReferenceArea fill={tokens.underlayHorizontal.danger} fillOpacity="1" y1={ThresholdTwo} />
                            <ReferenceArea
                                fill={tokens.underlayHorizontal.warning}
                                fillOpacity="1"
                                y1={ThresholdOne}
                                y2={ThresholdTwo}
                            />
                            <ReferenceArea fill={tokens.underlayHorizontal.normal} fillOpacity="1" y2={ThresholdOne} />
                        </>
                    ) : underlays === 'vertical' ? (
                        <>
                            <ReferenceArea fill={tokens.underlayVertical.edge} fillOpacity="1" x2={StartOfRange} />
                            <ReferenceArea
                                fill={tokens.underlayVertical.center}
                                fillOpacity="1"
                                x1={StartOfRange}
                                x2={EndOfRange}
                            />
                            <ReferenceArea fill={tokens.underlayVertical.edge} fillOpacity="1" x1={EndOfRange} />
                        </>
                    ) : null}
                    {lines
                        .filter((line) => !_.includes(disable, line.dataKey))
                        .map((line, i) => {
                            const lineColor = strokeFor(line, i);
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
                                            stroke={lineColor}
                                            dot={
                                                dots && {
                                                    fill: lineColor,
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
                                            stroke={lineColor}
                                            dot={
                                                dots && {
                                                    fill: lineColor,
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
                                    dataKey={line.dataKey}
                                    stroke={lineColor}
                                    dot={
                                        dots && {
                                            fill: lineColor,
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
                                stroke={tokens.refLine}
                                label={
                                    <CustomRefLabel
                                        pos="y"
                                        size={size}
                                        refLineStyle="text"
                                        yRefLabelText={underlayTextOne || 'Warning'}
                                        width="100%"
                                        tokens={tokens}
                                    />
                                }
                            />
                            <ReferenceLine
                                y={ThresholdTwo}
                                stroke={tokens.refLine}
                                label={
                                    <CustomRefLabel
                                        pos="y"
                                        size={size}
                                        refLineStyle="text"
                                        yRefLabelText={underlayTextTwo || 'Critical'}
                                        width="100%"
                                        tokens={tokens}
                                    />
                                }
                            />
                        </>
                    )}
                    {underlayLine && underlays === 'vertical' && (
                        <>
                            <ReferenceLine
                                x={StartOfRange}
                                stroke={tokens.refLine}
                                label={
                                    <CustomRefLabel
                                        pos="x"
                                        size={size}
                                        refLineStyle="text"
                                        xRefLabelText={underlayTextOne}
                                        width="100%"
                                        tokens={tokens}
                                    />
                                }
                            />
                            <ReferenceLine
                                x={EndOfRange}
                                stroke={tokens.refLine}
                                label={
                                    <CustomRefLabel
                                        pos="x"
                                        size={size}
                                        refLineStyle="text"
                                        xRefLabelText={underlayTextTwo}
                                        width="100%"
                                        tokens={tokens}
                                    />
                                }
                            />
                        </>
                    )}
                </RechartsLineChart>
            </ResponsiveContainer>
        </Box>
    );
};
