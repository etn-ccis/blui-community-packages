import React, { useState } from "react";
import PropTypes from "prop-types";
import { Box, Typography } from "@mui/material";
import { ChannelValue } from "@brightlayer-ui/react-components";
import Checkbox from "@mui/material/Checkbox";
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
import _ from "lodash";

//----------------------------------------------------------------------------------------------------
//                                        Custom functions
//----------------------------------------------------------------------------------------------------

// handleLegendClick, handleLegendChange, CheckboxLegend all work togther.  The click and change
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
        pb: "30px",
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
              pr: "30px",
              lineHeight: "20px",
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

export default function LineWithCustomLegend({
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
  const [disable, setDisable] = useState([]);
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
      content={CheckboxLegend} // This function can be found in "functions.jsx"
    />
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
            <YAxis stroke="black" tickLine={false} />
            {tooltipon}
            {legendOn}
            {lines
              .filter((line) => !_.includes(disable, line.dataKey))
              .map((line) => (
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
                />
              ))}
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}

LineWithCustomLegend.propTypes = {
  data: PropTypes.array.isRequired,
  lines: PropTypes.array.isRequired,
  xAxisKey: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  yAxisUnit: PropTypes.string,
  tooltip: PropTypes.bool,
  dots: PropTypes.bool,
  legend: PropTypes.bool,
  size: PropTypes.oneOf(["small", "medium", "large"]),
};

LineWithCustomLegend.defaultProps = {
  yAxisUnit: "W",
  tooltip: true,
  dots: true,
  legend: true,
  size: "medium",
};
