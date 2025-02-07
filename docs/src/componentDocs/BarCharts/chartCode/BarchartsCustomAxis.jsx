/* eslint-disable react/no-unused-prop-types */
import React, { useState } from "react";
import PropTypes from "prop-types";
import { Box, Typography } from "@mui/material";
import { ChannelValue } from "@brightlayer-ui/react-components";
import _ from "lodash";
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
  ResponsiveContainer,
} from "recharts";

//----------------------------------------------------------------------------------------------------
//                                        Custom functions
//----------------------------------------------------------------------------------------------------

// changes the default legend to a colored square and then the name of the data.
function CustomLegend({ payload }) {
  return payload.map((item) => (
    <Box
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
      key={Math.random() * 1000}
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

// Tooltip with a colored dot for the color of the line or bar, the name, and the value.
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
        {payload[0].payload[xAxisKey]}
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

export default function BarchartsCustomAxis({
  label,
  bars,
  xAxisKey,
  data,
  yAxisUnit,
  tooltip,
  legend,
  size,
}) {
  const legendOn = legend ? (
    <Legend
      verticalAlign="top"
      height={48}
      align="left"
      content={<CustomLegend />}
    />
  ) : (
    <Box />
  );
  const tickInterval = Number(size === "large" ? 0 : size === "medium" ? 1 : 2);
  const channelFont = size === "large" ? 16 : 12;
  const radiusArray = size === "small" ? [4, 4, 0, 0] : [5, 5, 0, 0];

  const tooltipon = tooltip ? (
    <Tooltip
      wrapperStyle={{ outline: "none" }}
      content={
        <MultiPointTooltipWithHeading
          xAxisKey={xAxisKey}
          yAxisUnit={yAxisUnit}
        />
      }
      cursor={false}
    />
  ) : (
    <Box />
  );

  const [focusBar, setFocusBar] = useState(null);
  const [mouseLeave, setMouseLeave] = useState(true);
  const maxHeight = size === "large" ? 520 : size === "medium" ? 355 : 255;

  return (
    <Box data-testid="bar" sx={{ textAlign: "left" }}>
      <Typography
        variant="h1"
        sx={{
          fontFamily: "Open Sans",
          fontWeight: 700,
          fontSize: "32px",
          lineHeight: "44px",
          marginBottom: "16px",
        }}
      >
        {label}
      </Typography>
      <Box
        sx={{
          maxWidth: size === "large" ? 960 : size === "medium" ? 420 : 320,
        }}
      >
        <ResponsiveContainer height={maxHeight}>
          <BarChart
            barCategoryGap="20%"
            barGap={0}
            width={size === "large" ? 960 : size === "medium" ? 420 : 320}
            height={size === "large" ? 600 : size === "medium" ? 355 : 255}
            data={data}
            stackOffset="sign"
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
              tickLine={false}
              stroke="black"
              interval={tickInterval}
              dataKey={xAxisKey}
              tick={<XChannelValueLabel channelFont={channelFont} />}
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
            {bars
              .filter((bar) => !_.includes(bar.dataKey))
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
                      opacity={
                        focusBar !== index || mouseLeave ? "100%" : "70%"
                      }
                      key={`${entry[xAxisKey]}${bar.dataKey}`}
                    />
                  ))}
                </Bar>
              ))}
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}

BarchartsCustomAxis.propTypes = {
  data: PropTypes.array.isRequired,
  bars: PropTypes.array.isRequired,
  xAxisKey: PropTypes.string.isRequired,
  yAxisUnit: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  tooltip: PropTypes.bool.isRequired,
  legend: PropTypes.bool.isRequired,
  size: PropTypes.oneOf(["small", "medium", "large"]).isRequired,
};
