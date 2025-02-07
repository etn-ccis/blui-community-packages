/* eslint-disable max-len */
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
// The heading is the x-axis value.
function MultiPointTooltipWithHeading({
  active,
  payload,
  xAxisKey,
  yAxisUnit,
}) {
  if (active && payload?.length > 0) {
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
        {payload[0].payload[xAxisKey]}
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

export default function LineWithCustomAxis({
  label,
  lines,
  xAxisKey,
  data,
  yAxisUnit,
  tooltip,
  dots,
  legend,
  size,
}) {
  const tickInterval = Number(size === "large" ? 0 : size === "medium" ? 1 : 2);
  const lineStroke = Number(size === "large" ? 3 : size === "medium" ? 2 : 1);
  // const lineHeight = size === 'large' ? '22px' : '16px';
  const fontSize = size === "large" ? "16px" : "12px";
  const maxHeight = size === "large" ? 520 : size === "medium" ? 355 : 255;

  const tooltipon = tooltip ? (
    <Tooltip
      wrapperStyle={{ outline: "none" }}
      content={
        <MultiPointTooltipWithHeading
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
      align="left"
      layout="horizontal"
      content={<CustomLegend />}
      wrapperStyle={{ display: "flex", justifyContent: "left" }}
    />
  ) : (
    <div />
  );

  return (
    <Box>
      <Typography
        variant="h1"
        sx={{
          fontFamily: "Open Sans",
          fontWeight: 700,
          fontSize: "32px",
          lineHeight: "44px",
        }}
      >
        {label}
      </Typography>
      <br />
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
            height={size === "large" ? 600 : size === "medium" ? 355 : 255}
            data={data}
            margin={{
              right: 10,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              stroke="black"
              tickLine={false}
              dataKey={xAxisKey}
              interval={tickInterval}
            />
            <YAxis
              stroke="black"
              tickLine={false}
              tick={
                <YChannelValueLabel
                  yAxisUnit={yAxisUnit}
                  channelFont={fontSize}
                />
              }
            />
            {tooltipon}
            {legendOn}
            {lines.map((line) => (
              <Line
                key={line.dataKey}
                dataKey={line.dataKey}
                stroke={line.stroke}
                dot={
                  dots && {
                    fill: line.stroke,
                  }
                }
                strokeWidth={lineStroke}
                strokeDasharray={line.strokeDasharray}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}

LineCharts.propTypes = {
  data: PropTypes.array.isRequired,
  lines: PropTypes.array.isRequired,
  xAxisKey: PropTypes.string.isRequired,
  yAxisUnit: PropTypes.string,
  label: PropTypes.string.isRequired,
  tooltip: PropTypes.bool,
  dots: PropTypes.bool,
  legend: PropTypes.bool,
  size: PropTypes.oneOf(["small", "medium", "large"]),
};

LineCharts.defaultProps = {
  yAxisUnit: "",
  tooltip: true,
  dots: true,
  legend: true,
  size: "medium",
};
