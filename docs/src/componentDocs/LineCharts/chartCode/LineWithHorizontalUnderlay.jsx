import React, { useRef } from "react";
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
  ReferenceArea,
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

// function for label of reference line both text and chip style
// Please be aware if you label text is long you may need to alter the css to accommodate the longer text.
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

//----------------------------------------------------------------------------------------------------
//                                        Chart Code
//----------------------------------------------------------------------------------------------------

export default function LineWithHorizontalUnderlay({
  label,
  lines,
  xAxisKey,
  data,
  yAxisUnit,
  tooltip,
  dots,
  legend,
  size,
  thresholdOne,
  thresholdTwo,
  thresholdLine,
}) {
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

  const legendOn = legend ? (
    <Legend
      verticalAlign="top"
      height={48}
      align="center"
      layout="horizontal"
      content={<CustomLegend />}
      wrapperStyle={{ display: "flex", justifyContent: "left" }}
    />
  ) : null;
  const wrapperRef = useRef();
  const tickInterval = Number(size === "large" ? 0 : size === "medium" ? 1 : 2);
  const lineStroke = Number(size === "large" ? 3 : size === "medium" ? 2 : 1);
  const maxHeight = size === "large" ? 520 : size === "medium" ? 355 : 255;

  return (
    <Box>
      {/* <Typography variant="h1" sx={{ fontFamily: 'Open Sans', fontWeight: 700, fontSize: '32px', lineHeight: '44px' }}>
        {label}
      </Typography>
      <br /> */}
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
        ref={wrapperRef}
      >
        <ResponsiveContainer height={maxHeight}>
          <LineChart
            layout="horizontal"
            height={size === "large" ? 600 : size === "medium" ? 355 : 255}
            data={data}
            margin={{
              right: 10,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              stroke="black"
              tickLine={false}
              dataKey={xAxisKey}
              interval={tickInterval}
            />
            <YAxis stroke="black" tickLine={false} />
            {tooltipon}
            {legendOn}

            {/* for horizontal underlay  */}
            <ReferenceArea fill="#F9E8E8" fillOpacity="1" y1={thresholdTwo} />
            <ReferenceArea
              fill="#FDF9E6"
              fillOpacity="1"
              y1={thresholdOne}
              y2={thresholdTwo}
            />
            <ReferenceArea fill="#e7f6e4" fillOpacity="1" y2={thresholdOne} />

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
            {tooltipon}
            {/* ref line boundary of underlay  */}
            {thresholdLine && (
              <ReferenceLine
                y={thresholdOne}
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
                y={thresholdTwo}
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
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}

LineWithHorizontalUnderlay.propTypes = {
  data: PropTypes.array.isRequired,
  lines: PropTypes.array.isRequired,
  xAxisKey: PropTypes.string.isRequired,
  yAxisUnit: PropTypes.string,
  label: PropTypes.string.isRequired,
  tooltip: PropTypes.bool,
  legend: PropTypes.bool,
  dots: PropTypes.bool,
  thresholdOne: PropTypes.number,
  thresholdTwo: PropTypes.number,
  thresholdLine: PropTypes.bool,
  size: PropTypes.oneOf(["small", "medium", "large"]),
};

LineWithHorizontalUnderlay.defaultProps = {
  yAxisUnit: "W",
  tooltip: true,
  legend: true,
  dots: true,
  thresholdOne: 7000,
  thresholdTwo: 8500,
  size: "medium",
  thresholdLine: true,
};
