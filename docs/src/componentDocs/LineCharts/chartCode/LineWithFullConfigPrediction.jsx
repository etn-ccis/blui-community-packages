import React, { useRef, useState, useEffect } from "react";
import { ChannelValue } from "@brightlayer-ui/react-components";
import Checkbox from "@mui/material/Checkbox";
import { Box, Typography } from "@mui/material";
import PropTypes from "prop-types";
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
} from "recharts";
import _ from "lodash";

//----------------------------------------------------------------------------------------------------
//                                        Custom functions
//----------------------------------------------------------------------------------------------------

// function to iterate through json array and return max
function getMax(arr, prop) {
  let max;
  for (let i = 0; i < arr.length; i += 1) {
    if (max == null || parseInt(arr[i][prop], 10) > parseInt(max[prop], 10)) {
      max = arr[i];
    }
  }
  return max;
}

// function to return the highest and lowest value for the XAxis. This is specific to the predictive data format
const FindMinAndMaxXAxisValues = (data, lines, xAxisKey) => {
  let min = 0;
  let max = 0;

  if (data) {
    min = data[0][lines[0].dataKey1][0][xAxisKey];
    max =
      data[0][lines[0].dataKey2][data[0][lines[0].dataKey2].length - 1][
        xAxisKey
      ];

    data.forEach((lineData, i) => {
      if (min > lineData[lines[i].dataKey1][0][xAxisKey]) {
        min = lineData[lines[i].dataKey1][0][xAxisKey];
      }
      if (
        max <
        lineData[lines[i].dataKey2][lineData[lines[0].dataKey2].length - 1][
          xAxisKey
        ]
      ) {
        max =
          lineData[lines[i].dataKey2][lineData[lines[0].dataKey2].length - 1][
            xAxisKey
          ];
      }
    });
  }
  return { min, max };
};

// function to return dummy values for underlay with epoch type x axis
const UnderLayValuesForTimeData = (
  data,
  dataKey1,
  dataKey2,
  yAxisKey,
  xAxisKey,
) => {
  let globalMax = 0;
  let startOfRange;
  let endOfRange;
  for (let i = 0; i < data.length; i += 1) {
    const { [dataKey1]: actual } = data[i];
    const { [dataKey2]: predict } = data[i];
    const maxActual = getMax(actual, yAxisKey);
    const maxForecast = getMax(predict, yAxisKey);
    globalMax = Math.max(globalMax, maxActual[yAxisKey], maxForecast[yAxisKey]);
    startOfRange = actual[Math.floor(actual.length / 3)][xAxisKey];
    endOfRange = predict[Math.floor(predict.length * 0.66)][xAxisKey];
  }
  return [0.75 * globalMax, 0.96 * globalMax, startOfRange, endOfRange];
};

// function for label of reference line both text and chip style
// Please be aware if you label text is long you may need to alter the css to accomodate the longer text.
function CustomRefLabel({
  refLineStyle,
  pos,
  viewBox,
  yRefLabelText,
  xRefLabelText,
  width,
  isOutside,
}) {
  const positionRef = () => {
    if (isOutside) {
      return viewBox.width + 60;
    }
    return viewBox.width - 10;
  };

  return refLineStyle === "text" ? (
    <g>
      <text
        x={width}
        y={pos === "y" ? viewBox.y : viewBox.y}
        fill="#ffffff"
        dy={pos === "y" ? 3 : 20}
        dx={pos === "y" ? -65 : -25}
        style={{
          fontFamily: "Open Sans",
          fontStyle: "normal",
          fontWeight: "600",
          fontSize: "12px",
          lineHeight: "16px",
          textAlign: "center",
          borderColor: "white",
          borderWidth: 5,
          fill: "#424e54",
          backgroundColor: "white",
          textShadow:
            "1px 0 0 #fff, 0 -1px 0 #fff, 0 1px 0 #fff, -1px 0 0 #fff",
        }}
      >
        {pos === "y" ? yRefLabelText : xRefLabelText}
      </text>
    </g>
  ) : (
    <g>
      <rect
        x={pos === "y" ? positionRef() : viewBox.x - 35}
        y={pos === "y" ? viewBox.y - 15 : viewBox.y}
        width={70}
        height="30px"
        rx="15px"
        fill="#424e54"
      />
      <text
        x={pos === "y" ? positionRef() : viewBox.x}
        y={pos === "y" ? viewBox.y : viewBox.y}
        fill="#111"
        dy={pos === "y" ? 4 : 20}
        dx={pos === "y" ? 11 : -23}
        style={{
          fontFamily: "Open Sans",
          fontStyle: "normal",
          fontWeight: "600",
          fontSize: "12px",
          lineHeight: "16px",
          textAlign: "center",
          fill: "#ffffff",
        }}
      >
        {pos === "y" ? yRefLabelText : xRefLabelText}
      </text>
    </g>
  );
}

// Tooltip with a colored dot for the color of the line or bar, the name and the value.
// The heading is the x-axis value converted from epoch format.
function MultiPointTooltipWithHeadingEpoch({
  active,
  payload,
  xAxisKey,
  yAxisUnit,
}) {
  if (active && payload?.length > 0) {
    const time = () =>
      `${new Date(payload[0].payload[xAxisKey] * 1000).toLocaleString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      })}`;
    const t = time();
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          padding: "16px",
          gap: "8px",
          background: "#ffffff",
          boxShadow:
            "0px 2px 1px -1px rgba(0, 0, 0, 0.2), 0px 1px 1px rgba(0, 0, 0, 0.14), 0px 1px 3px rgba(0, 0, 0, 0.12)",
          borderRadius: "4px",
          fontFamily: "Open Sans",
          fontStyle: "normal",
          fontWeight: 400,
          fontSize: "14px",
          lineHeight: "20px",
          color: "#424e54",
        }}
      >
        {t}
        {payload.map((line, index) => (
          <Box
            key={line.color}
            sx={{ display: "flex", flexDirection: "row", padding: "5px 0px" }}
          >
            <Box
              sx={{
                display: "flex",
                width: "14px",
                height: "14px",
                backgroundColor: line.color,
                borderRadius: "50%",
              }}
            />
            <Typography
              sx={{ left: "10px", bottom: "3px", position: "relative" }}
            >
              {payload[index]?.name}
            </Typography>
            <Box
              sx={{
                paddingLeft: "50px",
                bottom: "3px",
                position: "relative",
                float: "right",
                marginLeft: "auto",
                marginRight: 0,
              }}
            >
              <ChannelValue
                key={line.dataKey}
                value={payload[0].payload[line.dataKey].toFixed(2)}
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

/// handleLegendClick, handleLegendChange, CheckboxLegend all work togther.  The click and change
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
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        paddingBottom: "30px",
      }}
    >
      {payload.map((entry, index) => {
        const { dataKey, color } = entry;
        return (
          <Box
            key={dataKey}
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              paddingRight: "30px",
            }}
          >
            <Checkbox
              checked={checked[index]}
              name={dataKey}
              sx={{
                color,
                "&.Mui-checked": {
                  color,
                },
                "&:hover": {
                  backgroundColor: "transparent",
                },
              }}
              onClick={() => {
                handleLegendClick(dataKey, disable, setDisable);
                handleLegendChange(index, checked, setChecked);
              }}
            />
            <Typography sx={{ fontWeight: 400, fontSize: "14px" }}>
              {dataKey}
            </Typography>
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

//----------------------------------------------------------------------------------------------------
//                                        Chart Code
//----------------------------------------------------------------------------------------------------

export default function LineWithFullConfigPrediction({
  label,
  lines,
  xAxisKey,
  data,
  yAxisUnit,
  tooltip,
  dots,
  legend,
  size,
  yAxisKey,
  underlays,
  dataKey1,
  dataKey2,
  thresholdLine,
  xRefLineValue,
  xRefLabelText,
  refLine,
}) {
  const channelFont = size === "large" ? 16 : 12;
  const [disable, setDisable] = useState([]);

  const tooltipon = tooltip ? (
    <Tooltip
      wrapperStyle={{ outline: "none" }}
      content={
        <MultiPointTooltipWithHeadingEpoch
          xAxisKey={xAxisKey}
          yAxisUnit={yAxisUnit}
        />
      }
      cursor={{
        stroke: "#727E84",
        strokeWidth: 1,
        strokeDasharray: "6 6",
      }}
    />
  ) : null;

  const tickArraySmall = [
    data[0][lines[0].dataKey1][0][xAxisKey],
    data[0][lines[0].dataKey1][0][xAxisKey] + 8 * 3600,
    data[0][lines[0].dataKey1][0][xAxisKey] + 16 * 3600,
    data[0][lines[0].dataKey1][0][xAxisKey] + 23 * 3600,
  ];
  const tickArrayMedium = [
    data[0][lines[0].dataKey1][0][xAxisKey],
    data[0][lines[0].dataKey1][0][xAxisKey] + 4 * 3600,
    data[0][lines[0].dataKey1][0][xAxisKey] + 8 * 3600,
    data[0][lines[0].dataKey1][0][xAxisKey] + 12 * 3600,
    data[0][lines[0].dataKey1][0][xAxisKey] + 16 * 3600,
    data[0][lines[0].dataKey1][0][xAxisKey] + 20 * 3600,
    data[0][lines[0].dataKey1][0][xAxisKey] + 24 * 3600,
  ];
  const tickArrayLarge = [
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
  const [ThresholdOne, ThresholdTwo, StartOfRange, EndOfRange] =
    UnderLayValuesForTimeData(data, dataKey1, dataKey2, yAxisKey, xAxisKey);

  const lineStroke = Number(size === "large" ? 3 : size === "medium" ? 2 : 1);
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
      content={CheckboxLegend}
    />
  );
  const maxHeight = size === "large" ? 520 : size === "medium" ? 355 : 255;
  const [dotsChanged, setDotsChanged] = useState(0);
  const lowestXAxisValue = FindMinAndMaxXAxisValues(data, lines, xAxisKey).min;
  const highestXAxisValue = FindMinAndMaxXAxisValues(data, lines, xAxisKey).max;
  const wrapperRef = useRef();

  useEffect(() => {
    setDotsChanged(dotsChanged + 1);
  }, [dots]);

  return (
    <Box>
      <Typography
        variant="h1"
        sx={{
          fontFamily: "Open Sans",
          fontStyle: "normal",
          fontWeight: "700",
          fontSize: "32px",
          lineHeight: "44px",
        }}
      >
        {label}
      </Typography>
      <Box
        className={`${size}Axis`}
        ref={wrapperRef}
        sx={{
          fontFamily: "Open Sans",
          fontStyle: "normal",
          fontWeight: "600",
          fontSize: size === "large" ? "16px" : "12px",
          lineHeight: size === "large" ? "22px" : "16px",
          color: "#424e54",
          maxWidth:
            size === "large" ? "960px" : size === "medium" ? "420px" : "320px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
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
                size === "large"
                  ? tickArrayLarge
                  : size === "medium"
                    ? tickArrayMedium
                    : tickArraySmall
              }
              allowDuplicatedCategory={false}
              tickFormatter={(num) =>
                `${new Date(num * 1000).toLocaleString("en-GB", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`
              }
              scale="time"
              domain={[lowestXAxisValue, highestXAxisValue]}
            />
            <YAxis
              stroke="black"
              tickLine={false}
              tick={
                <YChannelValueLabel
                  yAxisUnit={yAxisUnit}
                  channelFont={channelFont}
                />
              }
            />
            {tooltipon}
            {legendOn}
            {underlays === "horizontal" ? (
              <>
                <ReferenceArea
                  fill="#F9E8E8"
                  fillOpacity="1"
                  y1={ThresholdTwo}
                />
                <ReferenceArea
                  fill="#FDF9E6"
                  fillOpacity="1"
                  y1={ThresholdOne}
                  y2={ThresholdTwo}
                />
                <ReferenceArea
                  fill="#e7f6e4"
                  fillOpacity="1"
                  y2={ThresholdOne}
                />
              </>
            ) : underlays === "vertical" ? (
              <>
                <ReferenceArea
                  fill="#F1F8FA"
                  fillOpacity="1"
                  x2={StartOfRange}
                />
                <ReferenceArea
                  fill="#fffcf2"
                  fillOpacity="1"
                  x1={StartOfRange}
                  x2={EndOfRange}
                />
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
            {thresholdLine && (
              <ReferenceLine
                y={ThresholdOne}
                stroke="#424E54"
                label={
                  <CustomRefLabel
                    pos="y"
                    size={size}
                    refLineStyle="text"
                    yRefLabelText="Warning"
                    width="100%"
                  />
                }
              />
            )}
            {thresholdLine && (
              <ReferenceLine
                y={ThresholdTwo}
                stroke="#424E54"
                label={
                  <CustomRefLabel
                    pos="y"
                    size={size}
                    refLineStyle="text"
                    yRefLabelText="Critical"
                    width="100%"
                  />
                }
              />
            )}
            <ReferenceLine y={0} stroke="#424E54" />
            {refLine && (
              <ReferenceLine
                x={String(xRefLineValue).length === 0 ? "Fri" : xRefLineValue}
                stroke="#424E54"
                label={<CustomRefLabel xRefLabelText={xRefLabelText} />}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}

LineWithFullConfigPrediction.propTypes = {
  data: PropTypes.array.isRequired,
  lines: PropTypes.array.isRequired,
  xAxisKey: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  yAxisUnit: PropTypes.string,
  tooltip: PropTypes.bool,
  dots: PropTypes.bool,
  legend: PropTypes.bool,
  size: PropTypes.oneOf(["small", "medium", "large"]),
  thresholdLine: PropTypes.bool,
  refLine: PropTypes.bool,
  yRefLineStyle: PropTypes.oneOf(["text", "chip"]),
  xRefLineValue: PropTypes.number,
  xRefLabelText: PropTypes.string.isRequired,
};

LineWithFullConfigPrediction.defaultProps = {
  yAxisUnit: "",
  tooltip: true,
  dots: true,
  legend: true,
  size: "medium",
  thresholdLine: true,
  refLine: true,
  yRefLineStyle: "text",
  xRefLineValue: 1641061810,
};
