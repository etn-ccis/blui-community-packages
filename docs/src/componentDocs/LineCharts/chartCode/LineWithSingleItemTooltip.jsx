import React, { useState } from "react";
import PropTypes from "prop-types";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { MultiPointTooltipWithHeading } from "../../functions";

export default function LineWithSingleItemTooltip({
  label,
  lines,
  xAxisKey,
  data,
  yAxisUnit,
  legend,
  size,
}) {
  const tickInterval = Number(size === "large" ? 0 : size === "medium" ? 1 : 2);
  const lineStroke = Number(size === "large" ? 3 : size === "medium" ? 2 : 1);
  const [activeLine, setActiveLine] = useState([]);
  const maxHeight = size === "large" ? 520 : size === "medium" ? 355 : 255;
  const legendOn = legend ? (
    <Legend layout="horizontal" verticalAlign="top" />
  ) : (
    <div />
  );

  return (
    <div>
      <h1 className="headerLabel">{label}</h1>
      <div className={`${size}Axis`}>
        <ResponsiveContainer height={maxHeight}>
          <LineChart
            height={size === "large" ? 600 : size === "medium" ? 355 : 255}
            data={data}
            margin={{
              top: 5,
              right: 70,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              stroke="black"
              tickLine={false}
              dataKey={xAxisKey}
              interval={tickInterval}
            />
            <YAxis stroke="black" tickLine={false} unit={yAxisUnit} />
            <Tooltip
              wrapperStyle={{ outline: "none" }}
              content={
                <MultiPointTooltipWithHeading
                  xAxisKey={xAxisKey}
                  yAxisUnit={yAxisUnit}
                  lines={size === "large" ? lines : activeLine}
                />
              }
              cursor={false}
            />
            {legendOn}
            {lines.map((line) => (
              <Line
                key={line.dataKey}
                dataKey={line.dataKey}
                stroke={line.stroke}
                activeDot={{
                  opacity: 0,
                  onMouseOver: () => setActiveLine([line]),
                  onMouseLeave: () => setActiveLine([]),
                }}
                strokeWidth={lineStroke}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
        <style jsx="true" global="true">
          {`
            .smallAxis {
              font-family: "Open Sans";
              font-style: normal;
              font-weight: 600;
              font-size: 12px;
              line-height: 16px;
              color: #424e54;
              max-width: 320px;
            }
            .mediumAxis {
              font-family: "Open Sans";
              font-style: normal;
              font-weight: 600;
              font-size: 12px;
              line-height: 16px;
              color: #424e54;
              max-width: 420px;
            }
            .largeAxis {
              font-family: "Open Sans";
              font-style: normal;
              font-weight: 600;
              font-size: 16px;
              line-height: 22px;
              color: #424e54;
              max-width: 960px;
            }
            .label {
              display: flex;
              flex-direction: row;
              align-items: flex-start;
              padding: 0px 0px;
              gap: 40px;
              width: 880px;
              height: 55px;
            }
            .legendcustom {
              display: flex;
              flex-direction: row;
              align-items: center;
              padding: 32px 0px;
              gap: 40px;
              width: 600px;
              height: 39px;
            }
            .headerLabel {
              height: 44px;
              font-family: "Open Sans";
              font-style: normal;
              font-weight: 700;
              font-size: 32px;
              line-height: 44px;
            }
          `}
        </style>
      </div>
    </div>
  );
}

LineWithSingleItemTooltip.propTypes = {
  data: PropTypes.array.isRequired,
  lines: PropTypes.array.isRequired,
  xAxisKey: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  yAxisUnit: PropTypes.string,
  legend: PropTypes.bool,
  size: PropTypes.oneOf(["small", "medium", "large"]),
};

LineWithSingleItemTooltip.defaultProps = {
  yAxisUnit: "W",
  legend: true,
  size: "medium",
};
