import React from "react";
import PropTypes from "prop-types";
import { Box, Typography } from "@mui/material";
import { ChannelValue } from "@brightlayer-ui/react-components";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";

//----------------------------------------------------------------------------------------------------
//                                        Custom functions
//----------------------------------------------------------------------------------------------------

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

export default function LineWithNegetive({
  label,
  lines,
  xAxisKey,
  data,
  yAxisUnit,
  dots,
  legend,
  size,
  tooltip,
}) {
  const legendOn = legend ? (
    <Legend
      verticalAlign="top"
      height={48}
      align="center"
      layout="horizontal"
      content={<CustomLegend />}
      wrapperStyle={{ display: "flex", justifyContent: "left" }}
    />
  ) : (
    <div />
  );
  const tickInterval = Number(size === "large" ? 0 : size === "medium" ? 1 : 2);
  const lineStroke = Number(size === "large" ? 3 : size === "medium" ? 2 : 1);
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
            layout="horizontal"
            width={size === "large" ? 960 : size === "medium" ? 420 : 320}
            height={size === "large" ? 600 : size === "medium" ? 355 : 255}
            data={data}
            margin={{
              right: 10,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              tickLine={false}
              dataKey={xAxisKey}
              interval={tickInterval}
              tick={{ fill: "#424E54" }}
              stroke="#D5D8DA"
              strokeDasharray="3 3"
            />
            <YAxis stroke="black" tickLine={false} />
            {tooltipon}
            {legendOn}

            {lines.map((line) => (
              <Line
                dataKey={line.dataKey}
                key={line.dataKey}
                stroke={line.stroke}
                dot={
                  dots && {
                    fill: line.stroke,
                  }
                }
                strokeDasharray={line.strokeDasharray}
                strokeWidth={lineStroke}
              />
            ))}
            <ReferenceLine y={0} stroke="#424E54" />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}

LineWithNegetive.propTypes = {
  data: PropTypes.array.isRequired,
  lines: PropTypes.array.isRequired,
  xAxisKey: PropTypes.string.isRequired,
  yAxisUnit: PropTypes.string,
  label: PropTypes.string.isRequired,
  legend: PropTypes.bool,
  dots: PropTypes.bool,
  size: PropTypes.oneOf(["small", "medium", "large"]),
};

LineWithNegetive.defaultProps = {
  yAxisUnit: "W",
  legend: true,
  dots: true,
  size: "medium",
};
