/* eslint-disable react/no-unused-prop-types */
import React, { useState } from "react";
import PropTypes from "prop-types";
import Checkbox from "@mui/material/Checkbox";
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
import { Box, Typography } from "@mui/material";
import _ from "lodash";

//----------------------------------------------------------------------------------------------------
//                                        Custom functions
//----------------------------------------------------------------------------------------------------

// handleLegendClick, handleLegendChange, CheckboxLegend all work together.  The click and change
// functions are accessing within the CheckboxLegend function. These functions create the clickable legend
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
              lineHeight: "20px",
              height: "20px",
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
          color: "#424E54",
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

export default function BarChartCustomLegend({
  label,
  bars,
  xAxisKey,
  data,
  tooltip,
  legend,
  size,
}) {
  const [disable, setDisable] = useState([]);
  const tickInterval = Number(size === "large" ? 0 : size === "medium" ? 1 : 2);
  const radiusArray = size === "small" ? [4, 4, 0, 0] : [5, 5, 0, 0];
  const tooltipon = tooltip ? (
    <Tooltip
      wrapperStyle={{ outline: "none" }}
      content={<MultiPointTooltipWithHeading xAxisKey={xAxisKey} />}
      cursor={false}
    />
  ) : (
    <Box />
  );

  const legendOn = legend && (
    <Legend
      className="legentlabel"
      layout="horizontal"
      verticalAlign="top"
      disable={disable}
      setDisable={setDisable}
      payload={bars.map((bar) => ({
        dataKey: bar.dataKey,
        color: bar.stroke,
      }))}
      content={CheckboxLegend} // This function can be found in "functions.jsx"
    />
  );

  const [focusBar, setFocusBar] = useState(null);
  const [mouseLeave, setMouseLeave] = useState(true);
  const maxHeight = size === "large" ? 520 : size === "medium" ? 355 : 255;

  return (
    <Box data-testid="bar">
      <Typography
        variant="h1"
        sx={{
          fontFamily: "Open Sans",
          fontStyle: "normal",
          fontWeight: 700,
          fontSize: "32px",
          lineHeight: "44px",
        }}
      >
        {label}
      </Typography>
      <br />
      <Box
        sx={{
          fontFamily: "Open Sans",
          fontStyle: "normal",
          fontWeight: 600,
          fontSize:
            size === "small" ? "12px" : size === "medium" ? "12px" : "16px",
          lineHeight:
            size === "small" ? "16px" : size === "medium" ? "16px" : "22px",
          color: "#424E54",
          maxWidth:
            size === "small" ? "320px" : size === "medium" ? "420px" : "960px",
        }}
      >
        <ResponsiveContainer height={maxHeight}>
          <BarChart
            barCategoryGap="20%"
            barGap={0}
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
              stroke="black"
              interval={tickInterval}
              dataKey={xAxisKey}
              tickLine={false}
            />
            <ReferenceLine y={0} stroke="#424E54" />
            <YAxis stroke="black" tickLine={false} />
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

BarChartCustomLegend.propTypes = {
  data: PropTypes.array.isRequired,
  bars: PropTypes.array.isRequired,
  xAxisKey: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  tooltip: PropTypes.bool,
  legend: PropTypes.bool,
  size: PropTypes.oneOf(["small", "medium", "large"]),
};

BarChartCustomLegend.defaultProps = {
  tooltip: true,
  legend: true,
  size: "medium",
};
