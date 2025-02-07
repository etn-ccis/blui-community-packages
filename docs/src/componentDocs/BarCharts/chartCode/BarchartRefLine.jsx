import React, { useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import { ChannelValue } from "@brightlayer-ui/react-components";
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
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import _ from "lodash";
import PropTypes from "prop-types";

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
        lineHeight: "20px",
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

// function for label of reference line both text and chip style
// Please be aware if your label text is long, you may need to alter the CSS to accommodate the longer text.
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
        dy={pos === "y" ? 3 : 20}
        dx={pos === "y" ? -65 : -25}
        style={{
          fontFamily: "Open Sans",
          fontStyle: "normal",
          fontWeight: 600,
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
        dy={pos === "y" ? 4 : 20}
        dx={pos === "y" ? 11 : -23}
        style={{
          fontFamily: "Open Sans",
          fontStyle: "normal",
          fontWeight: 600,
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

export default function BarchartRefLine({
  label,
  bars,
  data,
  tooltip,
  legend,
  size,
  xRefLineValue,
  yRefLineValue,
  yRefLabelText,
  xRefLabelText,
  xAxisKey,
  yAxisUnit,
  yRefLineStyle,
}) {
  const [disable] = useState([]);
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
  const legendOn = legend && (
    <Legend
      verticalAlign="top"
      height={48}
      align="left"
      content={<CustomLegend />}
    />
  );
  const [focusBar, setFocusBar] = useState(null);
  const [mouseLeave, setMouseLeave] = useState(true);
  const maxHeight = size === "large" ? 520 : size === "medium" ? 355 : 255;
  const wrapperRef = useRef();

  return (
    <Box data-testid="bar" sx={{ textAlign: "left" }}>
      {/* <Typography
        variant="h1"
        sx={{ fontFamily: 'Open Sans', fontWeight: 700, fontSize: '32px', lineHeight: '44px', marginBottom: '16px' }}
      >
        {label}
      </Typography> */}
      <Box
        sx={{ width: size === "large" ? 960 : size === "medium" ? 420 : 320 }}
        ref={wrapperRef}
      >
        <ResponsiveContainer height={maxHeight}>
          <BarChart
            barCategoryGap="20%"
            barGap={0}
            data={data}
            margin={{ right: 70 }}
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
              stroke="black"
              dataKey={xAxisKey}
              tickLine={false}
              tick={{
                fontFamily: "Open Sans",
                fontStyle: "normal",
                fontWeight: 600,
                fontSize: size === "large" ? "16px" : "12px",
                lineHeight: "22px",
                color: "#424E54",
              }}
            />
            <YAxis
              stroke="black"
              tickLine={false}
              tick={{
                fontFamily: "Open Sans",
                fontStyle: "normal",
                fontWeight: 600,
                fontSize: size === "large" ? "16px" : "12px",
                lineHeight: "22px",
                color: "#424E54",
              }}
            />
            {tooltipon}
            {legendOn}
            {bars
              .filter((bar) => !_.includes(disable, bar.dataKey))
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
                      key={Math.random() * 1000}
                      opacity={
                        focusBar !== index || mouseLeave ? "100%" : "70%"
                      }
                    />
                  ))}
                </Bar>
              ))}
            <ReferenceLine
              x={String(xRefLineValue).length === 0 ? "Fri" : xRefLineValue}
              stroke="black"
              label={<CustomRefLabel xRefLabelText={xRefLabelText} />}
            />
            <ReferenceLine
              y={yRefLineValue}
              stroke="#424E54"
              label={
                <CustomRefLabel
                  refLineStyle={yRefLineStyle}
                  pos="y"
                  isOutside
                  size={size}
                  yRefLabelText={yRefLabelText}
                  width="100%"
                />
              }
            />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}

BarchartRefLine.propTypes = {
  data: PropTypes.array.isRequired,
  bars: PropTypes.array.isRequired,
  label: PropTypes.string.isRequired,
  tooltip: PropTypes.bool,
  legend: PropTypes.bool,
  size: PropTypes.oneOf(["small", "medium", "large"]),
  yRefLabelText: PropTypes.string.isRequired,
  xRefLabelText: PropTypes.string.isRequired,
  xAxisKey: PropTypes.string.isRequired,
  yAxisUnit: PropTypes.string.isRequired,
};

BarchartRefLine.defaultProps = {
  tooltip: true,
  legend: true,
  size: "medium",
};
