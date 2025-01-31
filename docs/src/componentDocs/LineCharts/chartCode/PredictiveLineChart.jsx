import React from "react";
import PropTypes from "prop-types";
import { Box, Typography } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChannelValue } from "@brightlayer-ui/react-components";

//----------------------------------------------------------------------------------------------------
//                                        Custom functions
//----------------------------------------------------------------------------------------------------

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

// changes the default legend to a colored square and then the name of the data.
function CustomLegend({ payload }) {
  return payload.map((item) => (
    <Box
      key={Math.random() * 1000}
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        padding: "16px",
        gap: "8px",
        fontFamily: "Open Sans",
        fontStyle: "normal",
        fontWeight: 400,
        fontSize: "14px",
        lineHeight: "18px",
      }}
    >
      <Box
        sx={{
          display: "flex",
          width: "18px",
          height: "18px",
          backgroundColor: item.color,
          borderRadius: "10%",
        }}
      />
      {item.value}
    </Box>
  ));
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
          p: "16px",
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
            sx={{ display: "flex", flexDirection: "row", p: "5px 0px" }}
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
              sx={{
                left: "10px",
                bottom: "3px",
                position: "relative",
                fontSize: "14px",
              }}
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

//----------------------------------------------------------------------------------------------------
//                                        Chart Code
//----------------------------------------------------------------------------------------------------

export default function LineWithPrediction({
  data,
  lines,
  label,
  yAxisUnit,
  tooltip,
  xAxisKey,
  dots,
  legend,
  size,
  yAxisKey,
}) {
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

  const legendOn = legend ? (
    <Legend
      verticalAlign="top"
      height={48}
      align="center"
      layout="horizontal"
      payload={lines.map((line) => ({
        value: line.dataKey,
        name: line.dataey,
        color: line.stroke,
      }))}
      content={<CustomLegend />}
      wrapperStyle={{ display: "flex", justifyContent: "left" }}
    />
  ) : (
    <div />
  );

  const lineStroke = Number(size === "large" ? 3 : size === "medium" ? 2 : 1);
  const maxHeight = size === "large" ? 520 : size === "medium" ? 355 : 255;
  const lowestXAxisValue = FindMinAndMaxXAxisValues(data, lines, xAxisKey).min;
  const highestXAxisValue = FindMinAndMaxXAxisValues(data, lines, xAxisKey).max;

  return (
    <Box>
      <Box
        className={`${size}Axis`}
        sx={{
          fontFamily: "Open Sans",
          fontStyle: "normal",
          fontWeight: 600,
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
            layout="horizontal"
            height={size === "large" ? 600 : size === "medium" ? 355 : 255}
            margin={{
              right: 10,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              stroke="black"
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
              interval="preserveEnd"
              domain={[lowestXAxisValue, highestXAxisValue]}
            />

            <YAxis stroke="black" tickLine={false} />
            {tooltipon}
            {legendOn}
            {lines.map((line, i) => {
              const { [line.dataKey1]: actual } = data[i];

              return (
                <Line
                  key={Math.random() * 1000}
                  type="monotone"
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
            {lines.map((line, i) => {
              const { [line.dataKey2]: predict } = data[i];
              return (
                <Line
                  key={Math.random() * 1000}
                  name={line.dataLabel2}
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
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}

LineWithPrediction.propTypes = {
  data: PropTypes.array.isRequired,
  lines: PropTypes.array.isRequired,
  xAxisKey: PropTypes.string.isRequired,
  yAxisKey: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  yAxisUnit: PropTypes.string,
  legend: PropTypes.bool,
  dots: PropTypes.bool,
  size: PropTypes.oneOf(["small", "medium", "large"]),
};

LineWithPrediction.defaultProps = {
  yAxisUnit: "W",
  legend: true,
  dots: true,
  size: "medium",
};
